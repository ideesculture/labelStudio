// Editor state: the template being edited and the state of the interface (view, zoom, selection…).
// The template is replaced at start-up by the local draft (editor/draft.js, initStore in store.js).
import { reactive, watch } from 'vue'
import { createDefaultTemplate } from '../lib/template.js'
import { readItem, writeItem } from '../lib/storage.js'

const LS_UI = 'labelstudio.ui.v1'

export const state = reactive({
  template: createDefaultTemplate(),
  ui: {
    view: 'label',
    mode: 'filled',
    zoom: 3,
    sheetZoom: 0.5,
    grid: { show: true, snap: true, step: 1 },
    smartGuides: true,
    // Properties panel always starts collapsed (not kept between sessions); it is reopened on demand
    panelOpen: false,
    panelTab: 'label',
    record: 0,
    selected: [],
    cursor: null,
    spaceDown: false,
    printing: false,
  },
})

/** Restores the display preferences of the previous session, then saves them at every change. */
export function initUiPrefs() {
  let saved
  try {
    saved = JSON.parse(readItem(LS_UI) || '{}') || {}
  } catch {
    saved = {}
  }
  const ui = state.ui
  ui.view = saved.view === 'sheet' ? 'sheet' : 'label'
  ui.mode = saved.mode === 'fields' ? 'fields' : 'filled'
  ui.grid = { ...ui.grid, ...(saved.grid || {}) }
  ui.smartGuides = saved.smartGuides ?? true
  watch(
    () => [ui.view, ui.mode, ui.grid, ui.smartGuides],
    () => {
      const { view, mode, grid, smartGuides } = ui
      writeItem(LS_UI, JSON.stringify({ view, mode, grid, smartGuides }))
    },
    { deep: true },
  )
}
