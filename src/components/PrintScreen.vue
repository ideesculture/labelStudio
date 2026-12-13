<script setup>
import { ref, computed, onMounted, onBeforeUnmount, useId } from 'vue'
import { route, go, editAllowed } from '../router'
import { library, getEntry, SCOPES } from '../lib/library'
import { computeLayout } from '../lib/engine'
import { apiMode } from '../lib/api'
import { loadRecords, selection } from '../lib/selection'
import { PAPERS } from '../data/presets'
import { fmt } from '../lib/units'
import { openTemplate, newTemplate } from '../store'
import { usePrintSession } from '../composables/usePrintSession'
import Icon from './Icon.vue'
import Check from './Check.vue'
import Segmented from './Segmented.vue'
import DemoMenu from './DemoMenu.vue'
import TemplatePicker from './TemplatePicker.vue'
import TemplateThumb from './TemplateThumb.vue'
import SheetPages from './SheetPages.vue'
import TextSlots from './TextSlots.vue'
import { engineFor } from '../lib/printing'
import { t, tn } from '../lib/i18n'
import { readItem, writeItem } from '../lib/storage'

const LS_LAST = 'labelstudio.print.last'
const copiesId = useId()

// Template chosen from a file is not in the library: kept in memory only, at the address #/imprimer/fichier
// (route of the documented contract)
const FROM_FILE = 'fichier'
const fileTpl = ref(null)
const entry = computed(() => (route.templateId && route.templateId !== FROM_FILE ? getEntry(route.templateId) : null))
const tpl = computed(() => (route.templateId === FROM_FILE ? fileTpl.value : entry.value?.template) || null)
const scope = computed(() => (route.templateId === FROM_FILE ? 'file' : entry.value?.scope))

const {
  ctx, recs, otherType, shownCount, unavailable, unreadableFields,
  copies, started, start, paper, blockedUrl, sheet, layout, totalPages, total,
  busy, busyLabel, run, canCancel, cancel, cancelling, goBack, browserBlocked,
  nLabels, nSheets, nRecords,
} = usePrintSession({
  template: tpl, entry, fromFile: computed(() => scope.value === 'file'), device: 'desktop', resetCopies: true,
  failMessage: t('Printing failed'), where: 'PrintScreen.print',
})

function pick(chosen) {
  if (chosen.id && getEntry(chosen.id)) {
    writeItem(LS_LAST, chosen.id)
    go('print', chosen.id)
  } else {
    fileTpl.value = chosen
    go('print', FROM_FILE)
  }
}

const paperOpts = computed(() => PAPERS.map((p) => ({ value: p.id, label: p.id })))
const fits = (pid) => computeLayout({ ...tpl.value.sheet, paper: pid }, tpl.value.label).perPage > 0

const print = () => run(false)
const downloadPdf = () => run(true)
const browserHint = computed(() => engineFor(totalPages.value) === 'browser')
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
const lastId = readItem(LS_LAST)
// No usable template for the table and types of the selection
const noTemplate = computed(() => !library.items.some((e) => !apiMode || !e.table || !ctx.value.table || e.table === ctx.value.table))
const typeNames = computed(() => Object.keys(ctx.value.types || {}).join(', '))
const chooseHint = computed(() => (ctx.value.kind === 'set'
  ? tn('Choose a label template for the {n} record of the set.', 'Choose a label template for the {n} records of the set.', shownCount.value)
  : tn('Choose a label template for the {n} result of the search.', 'Choose a label template for the {n} results of the search.', shownCount.value)))
const unavailableText = computed(() => tn(
  '{n} record of the selection cannot be read (deleted, or not allowed): it will not be printed.',
  '{n} records of the selection cannot be read (deleted, or not allowed): they will not be printed.', unavailable.value))
const startHint = computed(() => tn('Printing starts at cell {cell} ({n} cell left blank).', 'Printing starts at cell {cell} ({n} cells left blank).', start.value))
</script>

<template>
  <div class="pscreen">
    <!-- Selection context (simulated in the demo) -->
    <div class="ctxbar">
      <button class="back" :title="apiMode ? ctx.back : t('{label} (simulation)', { label: ctx.back })" @click="goBack"><Icon name="arrowLeft" :size="15" />{{ ctx.back }}</button>
      <span class="vsep"></span>
      <span class="kind" :class="ctx.kind"><Icon :name="ctx.kind === 'set' ? 'layers' : 'search'" :size="13" />{{ ctx.kindLabel }}</span>
      <span class="ctitle">{{ ctx.title }}</span>
      <span class="ccount">· {{ nRecords(shownCount) }}</span>
      <span class="spacer"></span>
      <button v-if="editAllowed()" class="link" :title="t('Create or edit label templates')" @click="go('editor')"><Icon name="edit" :size="14" />{{ t('Template editor') }}</button>
      <DemoMenu />
    </div>

    <main class="scroll">
      <!-- Step 1: choose a template -->
      <div v-if="!tpl" class="wrap">
        <header class="head">
          <h1>{{ t('Print labels') }}</h1>
          <p>{{ chooseHint }} {{ t('The preview shows the first record.') }}</p>
        </header>
        <div v-if="unavailable" class="note warn"><Icon name="warning" :size="15" /><span>{{ unavailableText }}</span></div>
        <div v-if="route.templateId && library.ready" class="note warn"><Icon name="warning" :size="15" /><span>{{ t('This template no longer exists. Choose another one.') }}</span></div>
        <div v-if="library.ready && noTemplate" class="empty">
          <Icon name="label" :size="28" />
          <h2>{{ typeNames ? t('No label template for records of type {types}.', { types: typeNames }) : t('No label template for the records of this table.') }}</h2>
          <p v-if="editAllowed()">{{ t('Create a first template in the editor.') }}</p>
          <p v-else>{{ t('Ask a labelStudio administrator to create a template or to share one with you.') }}</p>
          <button v-if="editAllowed()" class="btn primary" @click="createTemplate"><Icon name="plus" :size="15" />{{ t('Create a template') }}</button>
        </div>
        <TemplatePicker v-if="library.ready" :can-create="editAllowed()" :record="recs[0]" :selected-id="lastId" :pick-label="t('Use')" @pick="pick" @create="createTemplate" />
      </div>

      <!-- Step 2: check and print -->
      <div v-else class="wrap step2">
        <div class="preview">
          <SheetPages :template="tpl" :sheet="sheet" :records="recs" :pickable="started" @start="start = $event" />
        </div>

        <aside class="side">
          <button class="change" @click="go('print')"><Icon name="chevronLeft" :size="14" />{{ t('Change template') }}</button>
          <div class="model">
            <div class="mthumb"><TemplateThumb :template="tpl" :record="recs[0]" :max-w="250" :max-h="120" /></div>
            <div class="mname">{{ tpl.name }} <span class="badge" :class="'b-' + scope">{{ SCOPES[scope]?.badge }}</span></div>
            <div class="msub">{{ t('Label {w} × {h} mm · {n} per {paper} sheet', { w: fmt(tpl.label.width, 1), h: fmt(tpl.label.height, 1), n: layout.perPage, paper: sheet.paper }) }}</div>
          </div>

          <div class="field">
            <label class="flabel" :for="copiesId">{{ t('Copies per record') }}</label>
            <div class="stepper">
              <button :disabled="copies <= 1" :title="t('Fewer copies')" :aria-label="t('Fewer copies')" @click="copies--"><Icon name="minus" :size="15" /></button>
              <input :id="copiesId" v-model.number="copies" inputmode="numeric" @change="copies = Math.min(99, Math.max(1, Math.round(copies) || 1))" />
              <button :disabled="copies >= 99" :title="t('More copies')" :aria-label="t('More copies')" @click="copies++"><Icon name="plus" :size="15" /></button>
            </div>
          </div>

          <div v-if="tpl.sheet.allowPaperChange" class="field col">
            <span class="flabel">{{ t('Paper') }}</span>
            <Segmented v-model="paper" :options="paperOpts.filter(o => fits(o.value))" stretch :aria-label="t('Paper')" />
          </div>

          <div class="field col">
            <Check v-model="started">{{ t('My sheet is already partly used') }}</Check>
            <template v-if="started">
              <p class="hint">{{ t('Click the first free cell, here or on the preview.') }}</p>
              <div class="mini" :style="{ gridTemplateColumns: `repeat(${layout.cols}, 1fr)`, aspectRatio: `${layout.paper.w} / ${layout.paper.h}` }">
                <button v-for="i in layout.perPage" :key="i" :class="{ used: i - 1 < start, first: i - 1 === start }"
                  :title="t('Cell {n}', { n: i })" :aria-label="t('Cell {n}', { n: i })" :aria-pressed="i - 1 === start" @click="start = i - 1"></button>
              </div>
              <p class="hint"><TextSlots :text="startHint"><template #cell><strong>{{ start + 1 }}</strong></template></TextSlots></p>
            </template>
          </div>

          <div v-if="!layout.perPage" class="note warn"><Icon name="warning" :size="15" /><span>{{ t('This template does not fit on this paper.') }}</span></div>

          <div v-if="selection.recordsError" class="note warn">
            <Icon name="warning" :size="15" />
            <span class="grow">{{ t('The records could not be read: {message}', { message: selection.recordsError.message }) }}
              <button class="link small" @click="loadRecords(tpl)">{{ t('Retry') }}</button></span>
          </div>
          <div v-if="selection.loading" class="note"><Icon name="clock" :size="15" /><span>{{ t('Reading records… {done} / {total}',
            { done: selection.progress, total: selection.ids.length }) }}</span></div>
          <div v-if="unavailable" class="note warn"><Icon name="warning" :size="15" /><span>{{ unavailableText }}</span></div>
          <div v-if="unreadableFields.length" class="note warn">
            <Icon name="warning" :size="15" /><span>{{ t('Fields that cannot be read, printed empty: {list}', { list: unreadableFields.join(', ') }) }}</span>
          </div>
          <div v-if="otherType" class="note warn"><Icon name="warning" :size="15" /><span>{{ tn('{n} record of another type will not be printed.',
            '{n} records of another type will not be printed.', otherType) }}</span></div>
          <div class="summary">
            <strong>{{ nLabels(total) }}</strong> {{ t('on {sheets} of {paper}', { sheets: nSheets(totalPages), paper: sheet.paper }) }}
          </div>
          <div v-if="browserBlocked" class="note warn browser-old"><Icon name="warning" :size="15" /><span>{{ browserBlocked }}</span></div>
          <button class="btn primary big"
            :disabled="!total || !!busy || selection.loading || !!selection.recordsError || !!browserBlocked"
            @click="print"><Icon name="print" :size="18" />{{ busy === 'print' ? busyLabel : t('Print') }}</button>
          <button class="btn big2"
            :disabled="!total || !!busy || selection.loading || !!selection.recordsError"
            @click="downloadPdf"><Icon name="download" :size="16" />{{ busy === 'pdf' ? busyLabel : t('Download the PDF') }}</button>
          <button v-if="canCancel" class="btn ghost big2" :disabled="cancelling" @click="cancel"><Icon name="close" :size="15" />{{ cancelling ? t('Cancelling…') : t('Cancel printing') }}</button>
          <div v-if="blockedUrl" class="note warn">
            <Icon name="warning" :size="15" />
            <span class="grow">{{ t('The browser blocked the new tab.') }} <a :href="blockedUrl" target="_blank" rel="noopener" @click="blockedUrl = null">{{ t('Open the PDF') }}</a></span>
          </div>
          <p class="hint center">{{ browserHint ? t('When printing: 100% scale, no margins.') : t('The PDF opens in a new tab: print it at 100%, without fit-to-page.') }}</p>
          <button v-if="editAllowed()" class="link small" @click="editTemplate"><Icon name="edit" :size="13" />{{ t('Edit this template') }}</button>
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
.b-national { color: var(--accent-hover); } .b-region { color: #8a4b00; } .b-personal { color: #2f6b3a; } .b-file { color: #6b3fa0; }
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
.mini button.used { background: repeating-linear-gradient(-45deg, #dfe3e8 0 2px, var(--bg) 2px 4px); }
.mini button.first { background: var(--accent); border-color: var(--accent); }
.summary { padding-top: 14px; border-top: 1px solid var(--border); font-size: 14px; color: var(--text-2); text-align: center; }
.summary strong { color: var(--text); font-size: 16px; }
.btn.big { height: 44px; justify-content: center; font-size: 15px; font-weight: 600; border-radius: 8px; }
.btn.big2 { height: 38px; justify-content: center; font-size: 14px; border-radius: 8px; margin-top: -8px; }
.hint.center { text-align: center; margin: -6px 0 0; }
.link.small { align-self: center; font-size: 12px; color: var(--text-3); }
.grow { flex: 1; }
</style>
