// Elements selected in the editor (ids in state.ui.selected).
import { computed } from 'vue'
import { state } from './state.js'

export const selectedEls = computed(() =>
  state.template.elements.filter((e) => state.ui.selected.includes(e.id)),
)

/** The selected element when exactly one is selected, null otherwise. */
export const selectedEl = computed(() => (selectedEls.value.length === 1 ? selectedEls.value[0] : null))

export function select(ids) {
  state.ui.selected = [...ids]
}

export function toggleSelect(id) {
  const s = state.ui.selected
  state.ui.selected = s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
}

export function selectAll() {
  state.ui.selected = state.template.elements.filter((e) => !e.locked && !e.hidden).map((e) => e.id)
}

export function bbox(els) {
  if (!els.length) return null
  const x1 = Math.min(...els.map((e) => e.x))
  const y1 = Math.min(...els.map((e) => e.y))
  const x2 = Math.max(...els.map((e) => e.x + e.w))
  const y2 = Math.max(...els.map((e) => e.y + e.h))
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }
}
