<script setup>
import { ref, computed } from 'vue'
import { state, records, history, undo, redo, printSheet } from '../store'
import { go } from '../router'
import { apiMode } from '../lib/api'
import { selection } from '../lib/selection'
import { closeApp } from '../lib/host'
import TemplateMenu from './TemplateMenu.vue'
import DemoMenu from './DemoMenu.vue'
import { recordTitle } from '../lib/fields'
import Icon from './Icon.vue'
import Segmented from './Segmented.vue'
import { t } from '../lib/i18n'

const menu = ref(null)
const recHint = computed(() => (!apiMode ? t('Sample record used for the preview')
  : selection.ids.length ? t('Record from the selection used for the preview (the first 20)') : t('Record from the database used for the preview (the first 10)')))
const backLabel = computed(() => (selection.ready && selection.back && selection.back !== t('Close') ? selection.back : t('Back')))
// closeApp asks first when the template has unsaved changes; these stay in the draft of the browser
function goBack() { closeApp() }
defineExpose({ onKey: (e) => menu.value?.onKey(e) })
const VIEWS = [
  { value: 'label', label: t('Label'), icon: 'label', title: t('Edit the label') },
  { value: 'sheet', label: t('Sheet'), icon: 'sheet', title: t('Preview of the full sheet') },
]
const MODES = [
  { value: 'filled', label: t('Filled preview'), icon: 'eye', title: t('Show sample values') },
  { value: 'fields', label: t('Fields'), icon: 'braces', title: t('Show field names') },
]

function setView(v) {
  state.ui.view = v
  if (v === 'sheet') state.ui.panelTab = 'sheet'
  else state.ui.panelTab = state.ui.selected.length ? 'element' : 'label'
}
// Sample records (demo), records of the selection or of the database (plugin)
function recordOption(r, i) {
  const vars = { i: i + 1, n: records.length, title: recordTitle(r) }
  return apiMode ? t('Record {i}/{n} · {title}', vars) : t('Sample {i}/{n} · {title}', vars)
}
function rec(d) {
  const n = records.length
  state.ui.record = (state.ui.record + d + n) % n
}
</script>

<template>
  <header class="toolbar">
    <button v-if="apiMode" class="back" type="button" :title="backLabel" @click="goBack"><Icon name="arrowLeft" :size="15" /><span class="lbl">{{ backLabel }}</span></button>
    <span v-if="apiMode" class="sep"></span>
    <div class="brand">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" />
        <path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      </svg>
      <span class="bname">labelStudio</span>
    </div>
    <nav class="screens">
      <button class="scr on" :title="t('Template editor')" aria-current="page">{{ t('Editor') }}</button>
      <button class="scr" :title="t('Print labels from a selection')" @click="go('print')">{{ t('Print labels') }}</button>
    </nav>
    <span class="sep"></span>
    <TemplateMenu ref="menu" />

    <span class="sep"></span>
    <Segmented class="views" :model-value="state.ui.view" :options="VIEWS" @update:model-value="setView" />
    <Segmented v-model="state.ui.mode" class="modes" :options="MODES" />

    <div class="recnav" :title="recHint">
      <button class="icon-btn sm" :title="t('Previous record')" :aria-label="t('Previous record')" @click="rec(-1)"><Icon name="chevronLeft" :size="14" /></button>
      <select v-model.number="state.ui.record" class="recsel" :aria-label="recHint">
        <option v-for="(r, i) in records" :key="i" :value="i">{{ recordOption(r, i) }}</option>
      </select>
      <button class="icon-btn sm" :title="t('Next record')" :aria-label="t('Next record')" @click="rec(1)"><Icon name="chevronRight" :size="14" /></button>
    </div>

    <span class="sep"></span>
    <button class="icon-btn" :disabled="!history.canUndo" :title="t('Undo (Ctrl Z)')" :aria-label="t('Undo (Ctrl Z)')" @click="undo"><Icon name="undo" /></button>
    <button class="icon-btn" :disabled="!history.canRedo" :title="t('Redo (Shift Ctrl Z)')" :aria-label="t('Redo (Shift Ctrl Z)')" @click="redo"><Icon name="redo" /></button>

    <span class="spacer"></span>
    <DemoMenu />
    <button class="btn test" :title="t('Print a test sheet with the sample records (Ctrl P)')" @click="printSheet"><Icon name="print" :size="15" /><span class="lbl">{{ t('Test sheet') }}</span></button>
    <button class="icon-btn" :class="{ on: state.ui.panelOpen }" :title="t('Show / hide properties')" :aria-label="t('Show / hide properties')"
      :aria-pressed="state.ui.panelOpen" @click="state.ui.panelOpen = !state.ui.panelOpen"><Icon name="panel" /></button>
  </header>
</template>

<style scoped>
.toolbar {
  display: flex; align-items: center; gap: 8px; height: 46px; padding: 0 10px 0 12px;
  background: var(--panel); border-bottom: 1px solid var(--border); min-width: 0;
}
.brand { display: flex; align-items: center; gap: 8px; flex: none; }
.back { display: inline-flex; align-items: center; gap: 6px; flex: none; border: 0; background: transparent; color: var(--text-2); font-size: 12.5px; padding: 4px 6px; border-radius: 6px; white-space: nowrap; }
.back:hover { background: var(--accent-soft); color: var(--accent); }
.bname { font-weight: 700; font-size: 13px; letter-spacing: -.01em; }
.screens { display: flex; gap: 2px; padding: 2px; background: #eceef1; border-radius: var(--radius); flex: none; }
.scr { height: 24px; padding: 0 9px; border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-2); font-weight: 500; white-space: nowrap; }
.scr:hover { color: var(--text); }
.scr.on { background: var(--panel); color: var(--text); font-weight: 600; box-shadow: 0 1px 2px rgba(16,24,40,.12); }
.recnav { display: flex; align-items: center; gap: 1px; min-width: 0; }
.recsel {
  height: 26px; max-width: 230px; min-width: 90px; padding: 0 6px; border: 1px solid var(--border-strong); border-radius: var(--radius-sm);
  background: var(--panel); text-overflow: ellipsis; font-size: 11.5px;
}
/* Nothing but the template menu shrinks: a control squeezed by its neighbours would be drawn over them */
.toolbar > * { flex: none; }
.toolbar > .tmenu { flex: 0 1 auto; }
.toolbar > .recnav { flex: 0 100 auto; }
.toolbar > .spacer { flex: 1 1 0; }
/* Narrow windows and tablets: the labels leave one after the other, the icons and their tooltips stay.
   A label is hidden from the eye only, so that the control keeps its accessible name */
@media (max-width: 1560px) { .bname { display: none; } }
@media (max-width: 1400px) { .recnav { display: none; } }
@media (max-width: 1240px) { .test .lbl { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } }
@media (max-width: 1140px) { .modes :deep(button span) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } }
@media (max-width: 1010px) {
  .back .lbl, .views :deep(button span) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .toolbar { gap: 6px; }
  .brand { display: none; }
}
</style>
