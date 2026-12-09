<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { route, go, context } from '../router'
import { library, getEntry, SCOPES } from '../lib/library'
import { computeLayout, paginate } from '../lib/sheet'
import { PAPERS } from '../data/presets'
import { fmt } from '../lib/units'
import { openTemplate, state, toast } from '../store'
import { createDefaultTemplate } from '../lib/template'
import Icon from './Icon.vue'
import Check from './Check.vue'
import Segmented from './Segmented.vue'
import DemoMenu from './DemoMenu.vue'
import TemplatePicker from './TemplatePicker.vue'
import TemplateThumb from './TemplateThumb.vue'
import SheetPages from './SheetPages.vue'
import PrintArea from './PrintArea.vue'
import { generatePdf } from '../lib/pdf'

const ctx = computed(() => context())
const recs = computed(() => ctx.value.records)
const LS_LAST = 'labelstudio.print.last'

// Template chosen from a file is not in the library: kept in memory only
const fileTpl = ref(null)
const entry = computed(() => (route.templateId && route.templateId !== 'fichier' ? getEntry(route.templateId) : null))
const tpl = computed(() => (route.templateId === 'fichier' ? fileTpl.value : entry.value?.template) || null)
const scope = computed(() => (route.templateId === 'fichier' ? 'file' : entry.value?.scope))

function pick(t) {
  if (t.id && getEntry(t.id)) {
    localStorage.setItem(LS_LAST, t.id)
    go('print', t.id)
  } else {
    fileTpl.value = t
    go('print', 'fichier')
  }
}

/* ---------- Simple print settings (not saved in the template) ---------- */
const copies = ref(1)
const started = ref(false)
const start = ref(0)
const paper = ref(null)
watch(tpl, (t) => { copies.value = 1; started.value = false; start.value = 0; paper.value = t?.sheet.paper || null })

const sheet = computed(() => {
  const t = tpl.value
  if (!t) return null
  return {
    ...t.sheet,
    paper: t.sheet.allowPaperChange && paper.value ? paper.value : t.sheet.paper,
    copies: copies.value,
    start: started.value ? start.value : 0,
    fill: 'successive',
    records: null,
  }
})
const layout = computed(() => (tpl.value ? computeLayout(sheet.value, tpl.value.label) : null))
const pages = computed(() => (tpl.value ? paginate(layout.value, sheet.value, recs.value) : []))
const total = computed(() => pages.value.reduce((a, p) => a + p.count, 0))
const paperOpts = computed(() => PAPERS.map((p) => ({ value: p.id, label: p.id })))
const fits = (pid) => computeLayout({ ...tpl.value.sheet, paper: pid }, tpl.value.label).perPage > 0

const printing = ref(false)
function print() { if (total.value) printing.value = true }
const pdfBusy = ref(false)
async function downloadPdf() {
  if (!total.value || pdfBusy.value) return
  pdfBusy.value = true
  try {
    const res = await generatePdf({ template: tpl.value, sheet: sheet.value, records: recs.value })
    toast(`PDF téléchargé : ${res.labels} étiquette(s), ${res.pages} page(s)`)
  } catch (err) {
    console.error(err)
    toast('La génération du PDF a échoué', 'error')
  } finally {
    pdfBusy.value = false
  }
}
const onKey = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p' && tpl.value) { e.preventDefault(); print() }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

function editTemplate() {
  openTemplate(tpl.value, { asNew: scope.value === 'file' })
  go('editor')
}
function createTemplate() {
  const t = createDefaultTemplate()
  t.name = 'Nouveau modèle'
  openTemplate(t, { asNew: true })
  go('editor')
}
const lastId = localStorage.getItem(LS_LAST)
const plural = (n, s) => `${n} ${s}${n > 1 ? 's' : ''}`
</script>

<template>
  <div class="pscreen">
    <!-- Simulated Comodo context -->
    <div class="ctxbar">
      <button class="back" :title="ctx.back + ' (simulation)'" @click="() => {}"><Icon name="arrowLeft" :size="15" />{{ ctx.back }}</button>
      <span class="vsep"></span>
      <span class="kind" :class="ctx.kind"><Icon :name="ctx.kind === 'set' ? 'layers' : 'search'" :size="13" />{{ ctx.kindLabel }}</span>
      <span class="ctitle">{{ ctx.title }}</span>
      <span class="ccount">· {{ plural(recs.length, ctx.kind === 'set' ? 'fiche' : 'résultat') }}</span>
      <span class="spacer"></span>
      <button class="link" title="Créer ou modifier des modèles d'étiquettes" @click="go('editor')"><Icon name="edit" :size="14" />Éditeur de modèles</button>
      <DemoMenu />
    </div>

    <main class="scroll">
      <!-- Step 1: choose a template -->
      <div v-if="!tpl" class="wrap">
        <header class="head">
          <h1>Imprimer des étiquettes</h1>
          <p>Choisissez un modèle d'étiquette pour les {{ plural(recs.length, ctx.kind === 'set' ? 'fiche' : 'résultat') }} {{ ctx.kind === 'set' ? 'de l\'ensemble' : 'de la recherche' }}.
            L'aperçu montre la première fiche.</p>
        </header>
        <div v-if="route.templateId && library.ready" class="note warn"><Icon name="warning" :size="15" /><span>Ce modèle n'existe plus. Choisissez-en un autre.</span></div>
        <TemplatePicker v-if="library.ready" :record="recs[0]" :selected-id="lastId" pick-label="Utiliser" @pick="pick" @create="createTemplate" />
      </div>

      <!-- Step 2: check and print -->
      <div v-else class="wrap step2">
        <div class="preview">
          <SheetPages :template="tpl" :sheet="sheet" :records="recs" :pickable="started" @start="start = $event" />
        </div>

        <aside class="side">
          <button class="change" @click="go('print')"><Icon name="chevronLeft" :size="14" />Changer de modèle</button>
          <div class="model">
            <div class="mthumb"><TemplateThumb :template="tpl" :record="recs[0]" :max-w="250" :max-h="120" /></div>
            <div class="mname">{{ tpl.name }} <span class="badge" :class="'b-' + scope">{{ SCOPES[scope]?.badge }}</span></div>
            <div class="msub">Étiquette {{ fmt(tpl.label.width, 1) }} × {{ fmt(tpl.label.height, 1) }} mm · {{ layout.perPage }} par planche {{ sheet.paper }}</div>
          </div>

          <div class="field">
            <span class="flabel">Copies par fiche</span>
            <div class="stepper">
              <button :disabled="copies <= 1" title="Moins" @click="copies--"><Icon name="minus" :size="15" /></button>
              <input v-model.number="copies" inputmode="numeric" @change="copies = Math.min(99, Math.max(1, Math.round(copies) || 1))" />
              <button :disabled="copies >= 99" title="Plus" @click="copies++"><Icon name="plus" :size="15" /></button>
            </div>
          </div>

          <div v-if="tpl.sheet.allowPaperChange" class="field col">
            <span class="flabel">Papier</span>
            <Segmented v-model="paper" :options="paperOpts.filter(o => fits(o.value))" stretch />
          </div>

          <div class="field col">
            <Check v-model="started">Ma planche est déjà entamée</Check>
            <template v-if="started">
              <p class="hint">Cliquez sur la première case libre, ici ou sur l'aperçu.</p>
              <div class="mini" :style="{ gridTemplateColumns: `repeat(${layout.cols}, 1fr)`, aspectRatio: `${layout.paper.w} / ${layout.paper.h}` }">
                <button v-for="i in layout.perPage" :key="i" :class="{ used: i - 1 < start, first: i - 1 === start }"
                  :title="`Case ${i}`" @click="start = i - 1"></button>
              </div>
              <p class="hint">Impression à partir de la case <strong>{{ start + 1 }}</strong> ({{ start }} case{{ start > 1 ? 's' : '' }} laissée{{ start > 1 ? 's' : '' }} vierge{{ start > 1 ? 's' : '' }}).</p>
            </template>
          </div>

          <div v-if="!layout.perPage" class="note warn"><Icon name="warning" :size="15" /><span>Ce modèle ne tient pas sur ce papier.</span></div>

          <div class="summary">
            <strong>{{ plural(total, 'étiquette') }}</strong> sur {{ plural(pages.length, 'planche') }} {{ sheet.paper }}
          </div>
          <button class="btn primary big" :disabled="!total" @click="print"><Icon name="print" :size="18" />Imprimer</button>
          <button class="btn big2" :disabled="!total || pdfBusy" @click="downloadPdf"><Icon name="download" :size="16" />{{ pdfBusy ? 'Génération du PDF…' : 'Télécharger le PDF' }}</button>
          <p class="hint center">À l'impression : échelle 100 %, sans marges.</p>
          <button class="link small" @click="editTemplate"><Icon name="edit" :size="13" />Modifier ce modèle</button>
        </aside>
      </div>
    </main>

    <PrintArea v-if="tpl" :template="tpl" :sheet="sheet" :records="recs" :active="printing" @done="printing = false" />
  </div>
</template>

<style scoped>
.pscreen { height: 100vh; display: flex; flex-direction: column; background: var(--bg); font-size: 13px; }
.ctxbar {
  display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 16px; flex: none;
  background: var(--accent); color: #fff;
}
.back { display: inline-flex; align-items: center; gap: 6px; border: 0; background: transparent; color: #e6edff; font-size: 12.5px; padding: 4px 6px; border-radius: 6px; }
.back:hover { background: rgba(255,255,255,.14); color: #fff; }
.vsep { width: 1px; height: 20px; background: rgba(255,255,255,.3); }
.kind { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; padding: 3px 8px; border-radius: 10px; background: #fff; color: var(--accent); }

.ctitle { font-weight: 600; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ccount { color: #e6edff; white-space: nowrap; }
.ctxbar .link { color: #e6edff; }
.ctxbar .link:hover { color: #fff; background: rgba(255,255,255,.14); }
.ctxbar :deep(.dbtn) { color: #e6edff; border-color: rgba(255,255,255,.5); }
.ctxbar :deep(.dbtn:hover), .ctxbar :deep(.dbtn.on) { color: #fff; border-color: #fff; }
.link { display: inline-flex; align-items: center; gap: 6px; border: 0; background: transparent; color: var(--text-2); padding: 5px 8px; border-radius: 6px; font-size: 12.5px; }
.link:hover { color: var(--accent); background: var(--accent-soft); }
main { flex: 1; min-height: 0; overflow: auto; }
.wrap { max-width: 1240px; margin: 0 auto; padding: 28px 32px 48px; display: flex; flex-direction: column; gap: 18px; }
.head h1 { margin: 0 0 6px; font-size: 24px; font-weight: 700; letter-spacing: -.01em; }
.head p { margin: 0; color: var(--text-2); font-size: 14px; }
.step2 { flex-direction: row; align-items: flex-start; gap: 28px; max-width: 1400px; }
.preview { flex: 1; min-width: 0; }
.side {
  position: sticky; top: 0; width: 320px; flex: none; display: flex; flex-direction: column; gap: 16px;
  padding: 18px; background: var(--panel); border: 1px solid var(--border); border-radius: 12px;
}
.change { align-self: flex-start; display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent; color: var(--accent); font-weight: 500; padding: 0; }
.change:hover { text-decoration: underline; }
.model { display: flex; flex-direction: column; gap: 6px; }
.mthumb { display: grid; place-items: center; padding: 12px; background: #eef0f3; border-radius: 8px; }
.mname { font-weight: 650; font-size: 15px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.msub { color: var(--text-2); font-size: 12.5px; }
.badge { font-size: 10.5px; font-weight: 600; padding: 1px 7px; border-radius: 9px; background: #eef0f3; }
.b-national { color: #1c47b8; } .b-region { color: #8a4b00; } .b-personal { color: #2f6b3a; } .b-file { color: #6b3fa0; }
.field { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 14px; border-top: 1px solid var(--border); }
.field.col { flex-direction: column; align-items: stretch; }
.flabel { font-weight: 600; }
.stepper { display: flex; align-items: center; border: 1px solid var(--border-strong); border-radius: 8px; overflow: hidden; }
.stepper button { width: 34px; height: 34px; border: 0; background: var(--panel-2); display: grid; place-items: center; color: var(--text-2); }
.stepper button:hover { background: var(--accent-soft); color: var(--accent); }
.stepper button:disabled { opacity: .35; pointer-events: none; }
.stepper input { width: 44px; height: 34px; border: 0; border-left: 1px solid var(--border); border-right: 1px solid var(--border); text-align: center; font-size: 15px; font-weight: 600; outline: none; }
.mini { display: grid; gap: 3px; padding: 6px; max-height: 260px; align-self: center; width: 150px; background: #fff; border: 1px solid var(--border); border-radius: 4px; box-shadow: 0 2px 8px rgba(16,24,40,.08); }
.mini button { border: 1px solid #cfd5dc; border-radius: 2px; background: #fff; padding: 0; min-height: 6px; }
.mini button:hover { border-color: var(--accent); background: var(--accent-soft-2); }
.mini button.used { background: repeating-linear-gradient(-45deg, #dfe3e8 0 2px, #f3f4f6 2px 4px); }
.mini button.first { background: var(--accent); border-color: var(--accent); }
.summary { padding-top: 14px; border-top: 1px solid var(--border); font-size: 14px; color: var(--text-2); text-align: center; }
.summary strong { color: var(--text); font-size: 16px; }
.btn.big { height: 44px; justify-content: center; font-size: 15px; font-weight: 600; border-radius: 8px; }
.btn.big2 { height: 38px; justify-content: center; font-size: 14px; border-radius: 8px; margin-top: -8px; }
.hint.center { text-align: center; margin: -6px 0 0; }
.link.small { align-self: center; font-size: 12px; color: var(--text-3); }
</style>
