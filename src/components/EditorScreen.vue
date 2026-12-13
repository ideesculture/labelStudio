<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import {
  state, undo, redo, removeSelected, duplicateSelected, nudge, selectAll, printSheet,
} from '../store'
import { ref } from 'vue'
import Toolbar from './Toolbar.vue'
import FieldPalette from './FieldPalette.vue'
import LabelCanvas from './LabelCanvas.vue'
import SheetPreview from './SheetPreview.vue'
import PropertiesPanel from './PropertiesPanel.vue'
import Icon from './Icon.vue'
import { computed } from 'vue'
import { apiMode } from '../lib/api'
import { unknownFields } from '../lib/template'
import { setCloseGuard } from '../lib/host'
import { dirty as isDirty } from '../store'
import { t } from '../lib/i18n'
import { modalOpen } from '../lib/modals'

// Template fields missing from its field list (demo keys, old files): rendered empty (§ d.1)
const unknown = computed(() => (apiMode ? unknownFields(state.template) : []))
// Close requested by the parent page: confirm if the template is not saved (§ g.5)
setCloseGuard(() => !isDirty.value || window.confirm(t('The template has unsaved changes. Close anyway?')))
onBeforeUnmount(() => setCloseGuard(null))

const isTyping = (e) => {
  const el = e.target
  return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
}

// Space held pans the view (label canvas or sheet preview), but only when the key is not meant for something else:
// focus on nothing in particular (page body) or in the view itself (data-space-pan), never on a button, a check
// box or a field of the panels, which keep the space bar
function spacePans(e) {
  const el = e.target
  if (!(el instanceof Element) || el === document.body || el === document.documentElement) return true
  return !!el.closest('[data-space-pan]')
}

const toolbar = ref(null)
// View shown (label canvas or sheet preview): its zoom commands (defineExpose)
const view = ref(null)

function onKey(e) {
  const mod = e.ctrlKey || e.metaKey
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
  if (mod && key === 's') { toolbar.value?.onKey(e); return }
  if (mod && key === 'p') { e.preventDefault(); printSheet(); return }
  // a modal dialog is open (Modal.vue): the editor shortcuts do not apply to the template behind it, wherever
  // the focus is (it may have fallen on the page body)
  if (isTyping(e) || modalOpen()) return
  if (mod && key === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return }
  if (mod && key === 'y') { e.preventDefault(); redo(); return }
  if (mod && (key === '0' || e.code === 'Digit0' || e.code === 'Numpad0')) { e.preventDefault(); view.value?.fit(); return }
  if (mod && (key === '1' || e.code === 'Digit1' || e.code === 'Numpad1')) { e.preventDefault(); view.value?.actual(); return }
  if (mod && (key === '=' || key === '+' || e.code === 'NumpadAdd')) { e.preventDefault(); view.value?.zoomIn(); return }
  if (mod && (key === '-' || e.code === 'NumpadSubtract')) { e.preventDefault(); view.value?.zoomOut(); return }
  if (key === ' ') {
    if (spacePans(e)) { e.preventDefault(); state.ui.spaceDown = true }
    return
  }
  if (state.ui.view !== 'label') return
  if (mod && key === 'd') { e.preventDefault(); duplicateSelected(); return }
  if (mod && key === 'a') { e.preventDefault(); selectAll(); return }
  if (key === 'Delete' || key === 'Backspace') {
    if (state.ui.selected.length) { e.preventDefault(); removeSelected() }
    return
  }
  if (key === 'Escape') { state.ui.selected = []; return }
  const step = e.shiftKey ? 5 : 0.5
  const arrows = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
  if (arrows[key] && state.ui.selected.length) {
    e.preventDefault()
    nudge(...arrows[key])
  }
}
function onKeyUp(e) { if (e.key === ' ') state.ui.spaceDown = false }
function onBlur() { state.ui.spaceDown = false }

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onBlur)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('keyup', onKeyUp)
  window.removeEventListener('blur', onBlur)
})

watch(() => state.ui.selected.length, (n, o) => {
  if (n && !o && state.ui.view === 'label') state.ui.panelTab = 'element'
})
</script>

<template>
  <div class="app">
    <Toolbar ref="toolbar" />
    <div v-if="unknown.length" class="unknown"><Icon name="warning" :size="14" />
      {{ t('Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.', { list: unknown.join(', ') }) }}</div>
    <div class="main">
      <FieldPalette />
      <div class="work">
        <div class="center">
          <LabelCanvas v-if="state.ui.view === 'label'" ref="view" />
          <SheetPreview v-else ref="view" />
        </div>
        <PropertiesPanel v-if="state.ui.panelOpen" />
        <button v-else class="reopen" :title="t('Show properties')" @click="state.ui.panelOpen = true">
          <Icon name="chevronLeft" :size="14" /><span>{{ t('Properties') }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.unknown { display: flex; gap: 8px; align-items: center; padding: 5px 14px; background: #fff4e5; color: #8a4b00; font-size: 12px; border-bottom: 1px solid #f3d8b0; }
.app { display: flex; flex-direction: column; height: 100vh; min-width: 960px; }
.main { flex: 1; display: grid; grid-template-columns: minmax(230px, 25%) 1fr; min-height: 0; }
.work { display: flex; min-width: 0; min-height: 0; }
.center { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.reopen {
  flex: none; width: 28px; display: flex; flex-direction: column; align-items: center; gap: 8px; padding-top: 10px;
  border: 0; border-left: 1px solid var(--border); background: var(--panel); color: var(--text-2);
}
.reopen span { writing-mode: vertical-rl; font-weight: 500; font-size: 11.5px; }
.reopen:hover { color: var(--accent); background: var(--panel-2); }
</style>
