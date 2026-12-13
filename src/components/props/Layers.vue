<script setup>
import { computed, ref, nextTick } from 'vue'
import { state, toggleSelect, moveElement } from '../../store'
import { elementName } from '../../lib/template'
import Icon from '../Icon.vue'
import Section from '../Section.vue'
import { t } from '../../lib/i18n'

const TYPE_ICON = { text: 'text', barcode: 'barcode', qr: 'qr', line: 'line', rect: 'rect', image: 'image' }
// Top-most element first, like a layer list
const items = computed(() => state.template.elements.map((el, i) => ({ el, i })).reverse())

function pick(el, e) {
  if (e.shiftKey || e.ctrlKey || e.metaKey) toggleSelect(el.id)
  else state.ui.selected = [el.id]
}

let dragFrom = null
// Drop indicator: gap index in the visual (top-first) list, 0..n
const dropGap = ref(null)
function onDragStart(i, e) { dragFrom = i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/x-layer', String(i)) }
function onDragOver(v, e) {
  if (dragFrom === null) return
  const r = e.currentTarget.getBoundingClientRect()
  dropGap.value = e.clientY < r.top + r.height / 2 ? v : v + 1
}
function clearDrop() { dropGap.value = null }
function onDrop() {
  const n = items.value.length
  if (dragFrom !== null && dropGap.value !== null) {
    const fromV = n - 1 - dragFrom
    let g = dropGap.value
    if (fromV < g) g -= 1
    if (g !== fromV) moveElement(dragFrom, n - 1 - g)
  }
  dragFrom = null
  clearDrop()
}
function onDragEnd() { dragFrom = null; clearDrop() }

/* ---------- Keyboard: each layer name is a button, a span so that the row stays draggable in every browser
   (Enter or Space selects, with Shift or Ctrl added to the selection). Up and down arrows go to the layer
   above or below and select it, Home and End to the first and last one, as a click would (so that up and down
   never act on another element than the one shown selected); with Alt, the layer itself moves up or down the
   list (towards the front or the back of the label). Left and right arrows still move the selected element. */
const list = ref(null)
const focusLayer = (id) => list.value?.querySelector(`[data-layer="${id}"] .nm`)?.focus()
function onLayerKey(el, v, e) {
  if (e.key === 'Enter' || e.key === ' ') {
    pick(el, e)
    return stop(e)
  }
  const n = items.value.length
  const step = { ArrowUp: -1, ArrowDown: 1 }[e.key]
  if (step && e.altKey) {
    // visual index v (top first) and model index i = n - 1 - v: up the list = towards the end of the model
    const i = n - 1 - v
    const to = i - step
    if (to < 0 || to >= n) return stop(e)
    const id = items.value[v].el.id
    moveElement(i, to)
    // the button may lose the focus when its row moves: given back once the list is rendered again
    nextTick(() => focusLayer(id))
    return stop(e)
  }
  const target = step ? v + step : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null
  if (target === null) return
  if (target >= 0 && target < n) {
    const id = items.value[target].el.id
    state.ui.selected = [id]
    focusLayer(id)
  }
  stop(e)
}
// The keys handled do not reach the shortcuts of the editor (arrows move the selected elements)
function stop(e) {
  e.preventDefault()
  e.stopPropagation()
}
</script>

<template>
  <Section :title="t('Layers ({n})', { n: items.length })">
    <ul ref="list" class="layers" :aria-label="t('Layers')">
      <li v-for="({ el, i }, v) in items" :key="el.id" class="layer" :data-layer="el.id"
        :class="{ sel: state.ui.selected.includes(el.id), hidden: el.hidden, 'drop-before': dropGap === v, 'drop-after': dropGap === v + 1 && v === items.length - 1 }"
        draggable="true" @dragstart="onDragStart(i, $event)" @dragover.prevent="onDragOver(v, $event)" @drop.prevent="onDrop"
        @dragend="onDragEnd" @click="pick(el, $event)">
        <Icon :name="TYPE_ICON[el.type]" :size="13" class="ti" />
        <span class="nm" role="button" tabindex="0" :aria-pressed="state.ui.selected.includes(el.id)" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"
          @keydown="onLayerKey(el, v, $event)">{{ elementName(el, state.template.fields) }}</span>
        <button class="icon-btn sm" :class="{ act: el.locked }" :title="el.locked ? t('Unlock') : t('Lock')" :aria-label="el.locked ? t('Unlock') : t('Lock')"
          :aria-pressed="el.locked" @click.stop="el.locked = !el.locked">
          <Icon :name="el.locked ? 'lock' : 'unlock'" :size="13" />
        </button>
        <button class="icon-btn sm" :class="{ act: el.hidden }" :title="el.hidden ? t('Show') : t('Hide')" :aria-label="el.hidden ? t('Show') : t('Hide')"
          :aria-pressed="el.hidden" @click.stop="el.hidden = !el.hidden">
          <Icon :name="el.hidden ? 'eyeOff' : 'eye'" :size="13" />
        </button>
      </li>
      <li v-if="!items.length" class="hint" style="padding: 6px 2px">{{ t('The label is empty.') }}</li>
    </ul>
  </Section>
</template>

<style scoped>
.layers { list-style: none; margin: 0 -6px; padding: 0; }
.layer {
  display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 2px 0 8px;
  border-radius: var(--radius-sm); cursor: pointer; user-select: none;
}
.layer { position: relative; }
.layer:hover { background: var(--panel-2); }
/* Insertion line shown where the dragged layer will land */
.layer.drop-before::before, .layer.drop-after::after {
  content: ''; position: absolute; left: 4px; right: 4px; height: 2px; border-radius: 2px;
  background: var(--accent); box-shadow: 0 0 0 1px var(--panel); pointer-events: none; z-index: 1;
}
.layer.drop-before::before { top: -1px; }
.layer.drop-after::after { bottom: -1px; }
.layer.sel { background: var(--accent-soft-2); }
.layer.sel .nm { color: var(--accent); font-weight: 500; }
.layer.hidden .nm, .layer.hidden .ti { opacity: .45; }
.ti { color: var(--text-3); }
.nm { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; border-radius: 2px; }
.layer .icon-btn { opacity: 0; }
.layer:hover .icon-btn, .layer .icon-btn.act { opacity: 1; }
/* reached with the keyboard (not after a click): lock and visibility buttons shown */
.layer:has(:focus-visible) .icon-btn { opacity: 1; }
.icon-btn.act { color: var(--text); }
</style>
