<script setup>
// Tablet mode (Galaxy Tab Active5): generate labels only, never edit templates.
import { ref, computed, watch, onMounted } from 'vue'
import { route, context } from '../router'
import { library, byScope, getEntry, SCOPES, REGION_CODE, WORDING, GROUP_TITLE, HAS_GROUP, readTemplateFile, saveToLibrary, uniqueName } from '../lib/library'
import { computeLayout, pageCount, labelCount } from '../lib/engine'
import { apiMode } from '../lib/api'
import { loadRecords, selection } from '../lib/selection'
import { printLabels } from '../lib/printing'
import { PAPERS } from '../data/presets'
import { fmt } from '../lib/units'
import { toast } from '../store'
import { closeApp, navigateTo } from '../lib/host'
import { reportError } from '../errors'
import { t, tn } from '../lib/i18n'
import Icon from './Icon.vue'
import TemplateThumb from './TemplateThumb.vue'
import SheetPages from './SheetPages.vue'

const ctx = computed(() => context())
const allRecs = computed(() => ctx.value.records)
const LS_LAST = 'labelstudio.print.last'
const nLabels = (n) => tn('{n} label', '{n} labels', n)
const nPages = (n) => tn('{n} page', '{n} pages', n)
const nSheets = (n) => tn('{n} sheet', '{n} sheets', n)
const nRecords = (n) => (ctx.value.kind === 'set' ? tn('{n} record', '{n} records', n) : tn('{n} result', '{n} results', n))

const TABS = [
  { id: 'shared', icon: 'users', label: t('Shared') },
  { id: 'personal', icon: 'user', label: t('My templates') },
  { id: 'file', icon: 'fileUp', label: t('File') },
]
const tab = ref('shared')

/* ---------- Template choice ---------- */
const selectedId = ref(null)
const fileTpl = ref(null) // template loaded from a file, kept in memory
const useFile = ref(false)
const tpl = computed(() => (useFile.value ? fileTpl.value : getEntry(selectedId.value)?.template) || null)
const scope = computed(() => (useFile.value ? 'file' : getEntry(selectedId.value)?.scope))
// Record values for the chosen template (plugin); type restriction of the template (D3)
watch(tpl, (tp) => { if (tp) loadRecords(tp) }, { immediate: true })
const recs = computed(() => {
  const types = tpl.value?.types
  return apiMode && types?.length ? allRecs.value.filter((r) => types.includes(r._type)) : allRecs.value
})

const groups = computed(() => (tab.value === 'shared'
  ? [
      ...(HAS_GROUP || byScope('region').length ? [{ id: 'region', title: GROUP_TITLE, items: byScope('region') }] : []),
      { id: 'national', title: WORDING.all, items: byScope('national') },
    ]
  : [{ id: 'personal', title: '', items: byScope('personal') }]))

function choose(id) {
  selectedId.value = id
  useFile.value = false
  localStorage.setItem(LS_LAST, id)
}

function initialChoice() {
  const wanted = [route.templateId, localStorage.getItem(LS_LAST)].find((id) => id && getEntry(id))
  const first = wanted || byScope('region')[0]?.id || byScope('national')[0]?.id || library.items[0]?.id
  if (first) {
    selectedId.value = first
    if (getEntry(first)?.scope === 'personal') tab.value = 'personal'
  }
}
onMounted(() => { if (library.ready) initialChoice() })
watch(() => library.ready, (r) => { if (r && !selectedId.value) initialChoice() })

const info = (tp) => t('{w} × {h} mm · {n} per {paper} sheet', { w: fmt(tp.label.width, 1), h: fmt(tp.label.height, 1), n: computeLayout(tp.sheet, tp.label).perPage, paper: tp.sheet.paper })

/* ---------- File ---------- */
const fileInput = ref(null)
const fileError = ref('')
async function onFile(e) {
  const f = e.target.files?.[0]
  e.target.value = ''
  fileError.value = ''
  if (!f) return
  try {
    fileTpl.value = await readTemplateFile(f)
  } catch (err) {
    fileTpl.value = null
    fileError.value = err.message
  }
}
function useFileTpl() { useFile.value = true }
async function saveFileToMine() {
  const copy = JSON.parse(JSON.stringify(fileTpl.value))
  copy.id = null
  copy.name = uniqueName(copy.name)
  let e
  try {
    e = await saveToLibrary(copy, 'personal')
  } catch (err) {
    reportError(err, t('The template could not be saved.'), 'TabletScreen.saveFile')
    return
  }
  toast(t('“{name}” saved to My templates', { name: copy.name }))
  fileTpl.value = null
  tab.value = 'personal'
  choose(e.id)
}

/* ---------- Settings ---------- */
const copies = ref(1)
const started = ref(false)
const start = ref(0)
const paper = ref(null)
// PDF whose new tab the browser blocked: offered as a link
const blockedUrl = ref(null)
watch(tpl, (tp) => { started.value = false; start.value = 0; paper.value = tp?.sheet.paper || null; blockedUrl.value = null })

const sheet = computed(() => {
  const tp = tpl.value
  if (!tp) return null
  return {
    ...tp.sheet,
    paper: tp.sheet.allowPaperChange && paper.value ? paper.value : tp.sheet.paper,
    copies: copies.value, start: started.value ? start.value : 0, fill: 'successive', records: null,
  }
})
const layout = computed(() => (tpl.value ? computeLayout(sheet.value, tpl.value.label) : null))
// Totals computed without building the pages: the pagination stops at 200 pages
const totalPages = computed(() => (tpl.value ? pageCount(tpl.value, sheet.value, recs.value) : 0))
const total = computed(() => (tpl.value ? labelCount(layout.value, sheet.value, recs.value) : 0))
const paperOpts = computed(() => (tpl.value?.sheet.allowPaperChange
  ? PAPERS.filter((p) => computeLayout({ ...tpl.value.sheet, paper: p.id }, tpl.value.label).perPage > 0)
  : []))
const clampStart = (v) => Math.min(Math.max(0, v), Math.max(0, (layout.value?.perPage || 1) - 1))

/* ---------- PDF ---------- */
const busy = ref(false)
async function makePdf() {
  if (!total.value || busy.value || selection.loading || selection.recordsError) return
  busy.value = true
  blockedUrl.value = null
  try {
    // PDF produced by wkhtmltopdf on the server (Q13), opened in a new tab
    const entry = useFile.value ? null : getEntry(selectedId.value)
    const res = await printLabels({
      template: tpl.value, templateId: entry?.serverId ?? null, revision: entry?.revision ?? null,
      sheet: sheet.value, records: recs.value, table: ctx.value.table, sel: ctx.value.sel ?? null,
      context: useFile.value ? 'file' : ctx.value.kind, device: 'tablet', download: false,
    })
    if (res.blockedUrl) blockedUrl.value = res.blockedUrl
    else if (res.engine === 'server') toast(t('PDF ready: {labels}, {pages}', { labels: nLabels(res.labels), pages: nPages(res.pages) }))
  } catch (err) {
    reportError(err, t('PDF generation failed'), 'TabletScreen.makePdf')
  } finally {
    busy.value = false
  }
}

// Back to the record, the set or the results (plugin); nothing to go back to in the demo
function goBack() {
  if (!apiMode) return
  if (ctx.value.returnUrl) navigateTo(ctx.value.returnUrl)
  else closeApp()
}
</script>

<template>
  <div class="tablet">
    <header class="ctxbar">
      <button class="back" type="button" @click="goBack"><Icon name="arrowLeft" :size="20" /><span>{{ ctx.back }}</span></button>
      <span class="kind"><Icon :name="ctx.kind === 'set' ? 'layers' : 'search'" :size="14" />{{ ctx.kindLabel }}</span>
      <span class="ctitle">{{ ctx.title }}</span>
      <span class="ccount">{{ nRecords(apiMode && !tpl ? selection.count : recs.length) }}</span>
    </header>

    <div class="body">
      <!-- Left (landscape) / top (portrait): choice and settings -->
      <section class="choose">
        <h1>{{ t('Labels to generate') }}</h1>
        <div class="tabs" role="tablist">
          <button v-for="tb in TABS" :key="tb.id" type="button" role="tab" :aria-selected="tab === tb.id" :class="{ on: tab === tb.id }" @click="tab = tb.id">
            <Icon :name="tb.icon" :size="20" />{{ tb.label }}
          </button>
        </div>

        <div v-if="tab !== 'file'" class="models">
          <template v-for="g in groups" :key="g.id">
            <div v-if="g.title" class="gtitle"><Icon :name="SCOPES[g.id].icon" :size="15" />{{ g.title }}<span v-if="g.id === 'region' && REGION_CODE" class="muted"> · {{ REGION_CODE }}</span></div>
            <button v-for="e in g.items" :key="e.id" type="button" class="model" :class="{ sel: !useFile && e.id === selectedId }" @click="choose(e.id)">
              <span class="mthumb"><TemplateThumb :template="e.template" :record="recs[0]" :max-w="112" :max-h="64" /></span>
              <span class="mtxt">
                <span class="mname">{{ e.name }}</span>
                <span class="msub">{{ info(e.template) }}</span>
              </span>
              <span class="radio" aria-hidden="true"><Icon v-if="!useFile && e.id === selectedId" name="check" :size="18" :stroke="2.5" /></span>
            </button>
            <p v-if="!g.items.length" class="empty">{{ g.id === 'personal' ? t('No personal template on this tablet.') : t('No template.') }}</p>
          </template>
        </div>

        <div v-else class="file">
          <button type="button" class="pick-file" @click="fileInput.click()">
            <Icon name="fileUp" :size="24" />
            <span><strong>{{ t('Choose a template file') }}</strong><small>{{ t('.json file exported from the editor on a computer') }}</small></span>
          </button>
          <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="onFile" />
          <div v-if="fileError" class="err"><Icon name="warning" :size="18" />{{ fileError }}</div>
          <div v-if="fileTpl" class="fcard" :class="{ sel: useFile }">
            <span class="mthumb"><TemplateThumb :template="fileTpl" :record="recs[0]" :max-w="112" :max-h="64" /></span>
            <span class="mtxt"><span class="mname">{{ fileTpl.name }}</span><span class="msub">{{ info(fileTpl) }}</span></span>
          </div>
          <div v-if="fileTpl" class="fbtns">
            <button type="button" class="tbtn primary" @click="useFileTpl"><Icon name="check" :size="18" />{{ t('Use') }}</button>
            <button type="button" class="tbtn" @click="saveFileToMine"><Icon name="save" :size="18" />{{ t('Save to My templates') }}</button>
          </div>
        </div>

        <div v-if="tpl" class="settings">
          <div class="set">
            <span class="slabel">{{ t('Copies per record') }}</span>
            <div class="stepper">
              <button type="button" :disabled="copies <= 1" :aria-label="t('Fewer copies')" @click="copies--"><Icon name="minus" :size="22" /></button>
              <output>{{ copies }}</output>
              <button type="button" :disabled="copies >= 99" :aria-label="t('More copies')" @click="copies++"><Icon name="plus" :size="22" /></button>
            </div>
          </div>
          <div v-if="paperOpts.length > 1" class="set">
            <span class="slabel">{{ t('Paper') }}</span>
            <div class="seg">
              <button v-for="p in paperOpts" :key="p.id" type="button" :class="{ on: sheet.paper === p.id }" @click="paper = p.id">{{ p.id }}</button>
            </div>
          </div>
          <button type="button" class="toggle" :class="{ on: started }" role="switch" :aria-checked="started" @click="started = !started">
            <span class="slabel">{{ t('Sheet already partly used') }}</span>
            <span class="track"><span class="knob"></span></span>
          </button>
          <div v-if="started" class="set">
            <span class="slabel">{{ t('First free cell') }}</span>
            <div class="stepper">
              <button type="button" :disabled="start <= 0" :aria-label="t('Previous cell')" @click="start = clampStart(start - 1)"><Icon name="minus" :size="22" /></button>
              <output>{{ start + 1 }}</output>
              <button type="button" :disabled="start >= layout.perPage - 1" :aria-label="t('Next cell')" @click="start = clampStart(start + 1)"><Icon name="plus" :size="22" /></button>
            </div>
          </div>
          <p v-if="started" class="hint">{{ t('You can also tap the cell in the preview.') }}</p>
        </div>
      </section>

      <!-- Preview -->
      <section class="preview">
        <div v-if="selection.recordsError" class="err">
          <Icon name="warning" :size="18" />
          <span class="grow">{{ t('The records could not be read: {message}', { message: selection.recordsError.message }) }}</span>
          <button type="button" class="tbtn" @click="loadRecords(tpl)">{{ t('Retry') }}</button>
        </div>
        <div v-if="blockedUrl" class="err">
          <Icon name="warning" :size="18" />
          <span class="grow">{{ t('The browser blocked the new tab.') }} <a :href="blockedUrl" target="_blank" rel="noopener" @click="blockedUrl = null">{{ t('Open the PDF') }}</a></span>
        </div>
        <template v-if="tpl">
          <div class="pinfo"><strong>{{ tpl.name }}</strong><span class="badge" :class="'b-' + scope">{{ SCOPES[scope]?.badge }}</span></div>
          <SheetPages :template="tpl" :sheet="sheet" :records="recs" :max-pages="3" :reserve="260" :pickable="started" @start="start = $event" />
        </template>
        <p v-else class="empty big">{{ t('Choose a template.') }}</p>
      </section>
    </div>

    <footer class="action">
      <span class="summary" v-if="tpl"><strong>{{ nLabels(total) }}</strong> · {{ nSheets(totalPages) }} {{ sheet.paper }}</span>
      <button type="button" class="generate" :disabled="!tpl || !total || busy || selection.loading || !!selection.recordsError" @click="makePdf">
        <Icon name="download" :size="24" />{{ busy ? t('Generating…') : t('Generate the PDF') }}
      </button>
    </footer>
  </div>
</template>

<style scoped>
.tablet {
  height: 100vh; display: grid; grid-template-rows: auto 1fr auto; background: var(--bg);
  font-size: 16px; line-height: 1.35; -webkit-tap-highlight-color: transparent; user-select: none;
}
button { touch-action: manipulation; }
.ctxbar {
  display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 16px 0 6px;
  background: var(--accent); color: #fff; overflow: hidden;
}
.back { display: inline-flex; align-items: center; gap: 6px; min-height: 48px; padding: 0 12px; border: 0; border-radius: 10px; background: transparent; color: #e6edff; font-size: 15px; white-space: nowrap; }
.back:active { background: rgba(255, 255, 255, .16); }
.kind { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 12px; background: #fff; color: var(--accent); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; flex: none; }
.ctitle { font-weight: 650; font-size: 17px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.ccount { color: #e6edff; white-space: nowrap; margin-left: auto; font-size: 15px; }

.body { display: grid; grid-template-columns: 440px 1fr; min-height: 0; }
.choose { display: flex; flex-direction: column; gap: 14px; padding: 16px; overflow-y: auto; background: var(--panel); border-right: 1px solid var(--border); }
h1 { margin: 0; font-size: 20px; font-weight: 700; }
.tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 4px; background: #eceef1; border-radius: 12px; }
.tabs button {
  display: flex; align-items: center; justify-content: center; gap: 5px; min-height: 48px; padding: 0 4px; border: 0; border-radius: 9px;
  background: transparent; color: var(--text-2); font-size: 14.5px; font-weight: 600; white-space: nowrap;
}
.tabs button.on { background: var(--panel); color: var(--accent); box-shadow: 0 1px 3px rgba(16, 24, 40, .18); }
.models { display: flex; flex-direction: column; gap: 8px; }
.gtitle { display: flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 14px; font-weight: 650; color: var(--text-2); }
.model, .fcard {
  display: flex; align-items: center; gap: 12px; min-height: 76px; padding: 8px 12px 8px 8px; text-align: left;
  border: 2px solid var(--border); border-radius: 12px; background: var(--panel); color: var(--text);
}
.model.sel, .fcard.sel { border-color: var(--accent); background: var(--accent-soft); }
.mthumb { flex: none; width: 120px; height: 68px; display: grid; place-items: center; background: #eef0f3; border-radius: 8px; }
.mtxt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.mname { font-weight: 650; font-size: 15px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.msub { font-size: 13px; color: var(--text-2); }
.radio { flex: none; width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--border-strong); display: grid; place-items: center; color: #fff; }
.model.sel .radio { background: var(--accent); border-color: var(--accent); }
.empty { color: var(--text-2); margin: 0; }
.empty.big { font-size: 18px; text-align: center; margin-top: 80px; }
.file { display: flex; flex-direction: column; gap: 12px; }
.pick-file {
  display: flex; align-items: center; gap: 14px; min-height: 72px; padding: 12px 16px; text-align: left;
  border: 2px dashed var(--border-strong); border-radius: 12px; background: var(--panel-2); color: var(--accent);
}
.pick-file span { display: flex; flex-direction: column; color: var(--text); }
.pick-file small { color: var(--text-2); font-size: 13px; }
.err { display: flex; gap: 8px; align-items: flex-start; padding: 12px; border-radius: 10px; background: var(--warn-bg); border: 1px solid var(--warn-border); color: var(--warn); font-size: 14px; }
.fbtns { display: flex; flex-direction: column; gap: 8px; }
.tbtn { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; border: 1px solid var(--border-strong); border-radius: 10px; background: var(--panel); font-size: 15px; font-weight: 600; }
.tbtn.primary { background: var(--accent); border-color: var(--accent); color: #fff; }

.settings { display: flex; flex-direction: column; gap: 10px; padding-top: 14px; border-top: 1px solid var(--border); }
.set { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; }
.slabel { font-weight: 600; font-size: 15px; }
.stepper { display: flex; align-items: center; border: 1px solid var(--border-strong); border-radius: 12px; overflow: hidden; background: var(--panel); }
.stepper button { width: 56px; height: 52px; border: 0; background: var(--panel-2); display: grid; place-items: center; color: var(--accent); }
.stepper button:disabled { color: var(--text-3); opacity: .5; }
.stepper button:active { background: var(--accent-soft-2); }
.stepper output { min-width: 56px; text-align: center; font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums; border-left: 1px solid var(--border); border-right: 1px solid var(--border); line-height: 52px; }
.seg { display: flex; gap: 4px; padding: 4px; background: #eceef1; border-radius: 12px; }
.seg button { min-width: 64px; min-height: 48px; border: 0; border-radius: 9px; background: transparent; font-size: 15px; font-weight: 600; color: var(--text-2); }
.seg button.on { background: var(--panel); color: var(--accent); box-shadow: 0 1px 3px rgba(16, 24, 40, .18); }
.toggle { display: flex; align-items: center; justify-content: space-between; min-height: 56px; padding: 0; border: 0; background: transparent; color: var(--text); text-align: left; }
.track { position: relative; width: 56px; height: 32px; border-radius: 16px; background: #cfd4db; transition: background .15s; flex: none; }
.knob { position: absolute; top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .3); transition: transform .15s; }
.toggle.on .track { background: var(--accent); }
.toggle.on .knob { transform: translateX(24px); }
.hint { margin: -4px 0 0; font-size: 13px; color: var(--text-2); }

.preview { min-width: 0; overflow-y: auto; padding: 16px 20px 24px; display: flex; flex-direction: column; gap: 10px; }
.pinfo { display: flex; align-items: center; gap: 10px; font-size: 15px; }
.badge { font-size: 12px; font-weight: 600; padding: 2px 9px; border-radius: 10px; background: #eef0f3; }
.b-national { color: #1c47b8; } .b-region { color: #8a4b00; } .b-personal { color: #2f6b3a; } .b-file { color: #6b3fa0; }

.action {
  display: flex; align-items: center; gap: 16px; padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: var(--panel); border-top: 1px solid var(--border); box-shadow: 0 -4px 16px rgba(16, 24, 40, .06);
}
.summary { flex: 1; font-size: 16px; color: var(--text-2); }
.summary strong { color: var(--text); font-size: 18px; }
.generate {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 60px; min-width: 320px; padding: 0 28px;
  border: 0; border-radius: 14px; background: var(--accent); color: #fff; font-size: 19px; font-weight: 700;
}
.generate:active { background: var(--accent-hover); }
.generate:disabled { opacity: .5; }

/* Portrait: everything stacked, choice list on top, preview below */
@media (orientation: portrait) {
  .body { grid-template-columns: 1fr; grid-template-rows: auto 1fr; overflow-y: auto; }
  .choose { overflow: visible; border-right: 0; border-bottom: 1px solid var(--border); }
  .models { display: grid; grid-template-columns: 1fr 1fr; }
  .gtitle, .models .empty { grid-column: 1 / -1; }
  .settings { display: grid; grid-template-columns: 1fr 1fr; column-gap: 24px; }
  .settings .hint { grid-column: 1 / -1; }
  .preview { overflow: visible; }
  .generate { min-width: 0; flex: 1; }
  .summary { flex: none; }
}
.grow { flex: 1; }
.err .tbtn { min-height: 40px; padding: 0 14px; flex: none; }
</style>
