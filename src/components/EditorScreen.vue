<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import {
  state, records, undo, redo, removeSelected, duplicateSelected, nudge, selectAll, viewApi, printSheet,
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

// Champs du modèle absents de sa liste de champs (clés de démonstration, fichiers anciens) : rendus vides (§ d.1)
const unknown = computed(() => (apiMode ? unknownFields(state.template) : []))
// Fermeture demandée par la page parente : confirmer si le modèle n'est pas enregistré (§ g.5)
setCloseGuard(() => !isDirty.value || window.confirm('Le modèle a des modifications non enregistrées. Fermer quand même ?'))
onBeforeUnmount(() => setCloseGuard(null))

const isTyping = (e) => {
  const t = e.target
  return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)
}

const toolbar = ref(null)

function onKey(e) {
  const mod = e.ctrlKey || e.metaKey
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
  if (mod && key === 's') { toolbar.value?.onKey(e); return }
  if (mod && key === 'p') { e.preventDefault(); printSheet(); return }
  if (isTyping(e)) return
  if (mod && key === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return }
  if (mod && key === 'y') { e.preventDefault(); redo(); return }
  if (mod && (key === '0' || e.code === 'Digit0' || e.code === 'Numpad0')) { e.preventDefault(); viewApi.fit?.(); return }
  if (mod && (key === '1' || e.code === 'Digit1' || e.code === 'Numpad1')) { e.preventDefault(); viewApi.actual?.(); return }
  if (mod && (key === '=' || key === '+' || e.code === 'NumpadAdd')) { e.preventDefault(); viewApi.zoomIn?.(); return }
  if (mod && (key === '-' || e.code === 'NumpadSubtract')) { e.preventDefault(); viewApi.zoomOut?.(); return }
  if (key === ' ') { e.preventDefault(); state.ui.spaceDown = true; return }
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
      Champs inconnus dans ce modèle, imprimés vides : {{ unknown.join(', ') }}. Remplacez-les par des champs de la palette.</div>
    <div class="main">
      <FieldPalette />
      <div class="work">
        <div class="center">
          <LabelCanvas v-if="state.ui.view === 'label'" />
          <SheetPreview v-else />
        </div>
        <PropertiesPanel v-if="state.ui.panelOpen" />
        <button v-else class="reopen" title="Afficher les propriétés" @click="state.ui.panelOpen = true">
          <Icon name="chevronLeft" :size="14" /><span>Propriétés</span>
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
