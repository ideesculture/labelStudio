<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { route, go, context, editAllowed } from '../router'
import { closeApp, navigateTo } from '../lib/host'
import { library, getEntry, SCOPES } from '../lib/library'
import { computeLayout, paginate } from '../lib/engine'
import { apiMode } from '../lib/api'
import { loadRecords, selection } from '../lib/selection'
import { PAPERS } from '../data/presets'
import { fmt } from '../lib/units'
import { openTemplate, newTemplate, state, toast } from '../store'
import Icon from './Icon.vue'
import Check from './Check.vue'
import Segmented from './Segmented.vue'
import DemoMenu from './DemoMenu.vue'
import TemplatePicker from './TemplatePicker.vue'
import TemplateThumb from './TemplateThumb.vue'
import SheetPages from './SheetPages.vue'
import { printLabels, engineFor } from '../lib/printing'

const ctx = computed(() => context())
const allRecs = computed(() => ctx.value.records)
const LS_LAST = 'labelstudio.print.last'

// Template chosen from a file is not in the library: kept in memory only
const fileTpl = ref(null)
const entry = computed(() => (route.templateId && route.templateId !== 'fichier' ? getEntry(route.templateId) : null))
const tpl = computed(() => (route.templateId === 'fichier' ? fileTpl.value : entry.value?.template) || null)
const scope = computed(() => (route.templateId === 'fichier' ? 'file' : entry.value?.scope))
// Valeurs des fiches pour le modèle choisi (plugin) ; restriction de types du modèle (D3)
watch(tpl, (t) => { if (t) loadRecords(t) }, { immediate: true })
const recs = computed(() => {
  const types = tpl.value?.types
  return apiMode && types?.length ? allRecs.value.filter((r) => types.includes(r._type)) : allRecs.value
})
const otherType = computed(() => allRecs.value.length - recs.value.length)
// Nombre de fiches annoncé : avant le choix d'un modèle, les valeurs des fiches ne sont pas encore lues
// (elles dépendent du modèle) ; le nombre vient alors de la sélection elle-même
const shownCount = computed(() => (apiMode && !tpl.value ? selection.count : recs.value.length))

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

// Impression : PDF produit par wkhtmltopdf sur le serveur (Q13) ; navigateur en démonstration
// ou si singlePageEngine = browser pour une planche seule
const busy = ref('')
const progress = ref(null)
async function run(download) {
  if (!total.value || busy.value) return
  busy.value = download ? 'pdf' : 'print'
  progress.value = null
  try {
    const res = await printLabels({
      template: tpl.value, templateId: entry.value?.serverId ?? null, revision: entry.value?.revision ?? null,
      sheet: sheet.value, records: recs.value, table: ctx.value.table, sel: ctx.value.sel ?? null,
      context: scope.value === 'file' ? 'file' : ctx.value.kind, device: 'desktop', download,
      onProgress: (job) => { progress.value = job },
    })
    if (res.engine === 'server') toast(`PDF prêt : ${plural(res.labels, 'étiquette')}, ${plural(res.pages, 'page')}`)
  } catch (err) {
    console.error(err)
    toast(err.message || "L'impression a échoué", 'error')
  } finally {
    busy.value = ''
    progress.value = null
  }
}
const print = () => run(false)
const downloadPdf = () => run(true)
const busyLabel = computed(() => {
  const j = progress.value
  if (!j) return 'Préparation…'
  if (j.status === 'queued') return j.queuePosition ? `En attente (${j.queuePosition})…` : 'En attente…'
  return `Production du PDF… ${j.progress || 0} %`
})
const browserHint = computed(() => engineFor(pages.value.length) === 'browser')
const onKey = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p' && tpl.value) { e.preventDefault(); print() }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

function editTemplate() {
  openTemplate(tpl.value, { asNew: scope.value === 'file' })
  go('editor')
}
async function createTemplate() {
  await newTemplate(ctx.value.table || null)
  go('editor')
}
const lastId = localStorage.getItem(LS_LAST)
// Aucun modèle utilisable pour la table et les types de la sélection
const noTemplate = computed(() => !library.items.some((e) => !apiMode || !e.table || !ctx.value.table || e.table === ctx.value.table))
const typeNames = computed(() => Object.keys(ctx.value.types || {}).join(', '))
function goBack() {
  if (!apiMode) return
  if (ctx.value.returnUrl) navigateTo(ctx.value.returnUrl)
  else closeApp()
}
const plural = (n, s) => `${n} ${s}${n > 1 ? 's' : ''}`
</script>

<template>
  <div class="pscreen">
    <!-- Contexte de la sélection (simulé en démonstration) -->
    <div class="ctxbar">
      <button class="back" :title="apiMode ? ctx.back : ctx.back + ' (simulation)'" @click="goBack"><Icon name="arrowLeft" :size="15" />{{ ctx.back }}</button>
      <span class="vsep"></span>
      <span class="kind" :class="ctx.kind"><Icon :name="ctx.kind === 'set' ? 'layers' : 'search'" :size="13" />{{ ctx.kindLabel }}</span>
      <span class="ctitle">{{ ctx.title }}</span>
      <span class="ccount">· {{ plural(shownCount, ctx.kind === 'set' ? 'fiche' : 'résultat') }}</span>
      <span class="spacer"></span>
      <button v-if="editAllowed()" class="link" title="Créer ou modifier des modèles d'étiquettes" @click="go('editor')"><Icon name="edit" :size="14" />Éditeur de modèles</button>
      <DemoMenu />
    </div>

    <main class="scroll">
      <!-- Step 1: choose a template -->
      <div v-if="!tpl" class="wrap">
        <header class="head">
          <h1>Imprimer des étiquettes</h1>
          <p>Choisissez un modèle d'étiquette pour les {{ plural(shownCount, ctx.kind === 'set' ? 'fiche' : 'résultat') }} {{ ctx.kind === 'set' ? 'de l\'ensemble' : 'de la recherche' }}.
            L'aperçu montre la première fiche.</p>
        </header>
        <div v-if="route.templateId && library.ready" class="note warn"><Icon name="warning" :size="15" /><span>Ce modèle n'existe plus. Choisissez-en un autre.</span></div>
        <div v-if="library.ready && noTemplate" class="empty">
          <Icon name="label" :size="28" />
          <h2>Aucun modèle d'étiquette pour les fiches {{ typeNames ? 'de type ' + typeNames : 'de cette table' }}.</h2>
          <p v-if="editAllowed()">Créez un premier modèle dans l'éditeur.</p>
          <p v-else>Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.</p>
          <button v-if="editAllowed()" class="btn primary" @click="createTemplate"><Icon name="plus" :size="15" />Créer un modèle</button>
        </div>
        <TemplatePicker v-if="library.ready" :can-create="editAllowed()" :record="recs[0]" :selected-id="lastId" pick-label="Utiliser" @pick="pick" @create="createTemplate" />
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

          <div v-if="selection.loading" class="note"><Icon name="clock" :size="15" /><span>Lecture des fiches… {{ selection.progress }} / {{ selection.ids.length }}</span></div>
          <div v-if="otherType" class="note warn"><Icon name="warning" :size="15" /><span>{{ otherType }} fiche{{ otherType > 1 ? 's' : '' }} d'un autre type ne {{ otherType > 1 ? 'seront' : 'sera' }} pas imprimée{{ otherType > 1 ? 's' : '' }}.</span></div>
          <div class="summary">
            <strong>{{ plural(total, 'étiquette') }}</strong> sur {{ plural(pages.length, 'planche') }} {{ sheet.paper }}
          </div>
          <button class="btn primary big" :disabled="!total || !!busy || selection.loading" @click="print"><Icon name="print" :size="18" />{{ busy === 'print' ? busyLabel : 'Imprimer' }}</button>
          <button class="btn big2" :disabled="!total || !!busy || selection.loading" @click="downloadPdf"><Icon name="download" :size="16" />{{ busy === 'pdf' ? busyLabel : 'Télécharger le PDF' }}</button>
          <p class="hint center">{{ browserHint ? "À l'impression : échelle 100 %, sans marges." : 'Le PDF s\'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.' }}</p>
          <button v-if="editAllowed()" class="link small" @click="editTemplate"><Icon name="edit" :size="13" />Modifier ce modèle</button>
        </aside>
      </div>
    </main>

  </div>
</template>

<style scoped>
.empty { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 22px 24px; margin-bottom: 18px;
  border: 1px dashed var(--border, #d6dae0); border-radius: 10px; background: #fff; color: var(--text-2); }
.empty h2 { font-size: 16px; color: var(--text, #1f242b); margin: 0; }
.empty p { margin: 0; }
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
