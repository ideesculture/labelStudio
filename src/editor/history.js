// Undo history of the editor: snapshots (JSON) of the template, each step also saved as the local draft.
import { reactive, watch } from 'vue'
import { state } from './state.js'
import { writeDraft } from './draft.js'

// Steps kept for undo
const MAX_STEPS = 200
// Changes closer together than this delay (ms) make a single step (typing, dragging)
const STEP_DELAY = 300

const undoStack = []
const redoStack = []
export const history = reactive({ canUndo: false, canRedo: false })
let last = JSON.stringify(state.template)
let paused = 0
let timer = null

function syncHistory() {
  history.canUndo = undoStack.length > 0
  history.canRedo = redoStack.length > 0
}

/** Records the current template as a step, if it changed since the last one. */
export function checkpoint() {
  clearTimeout(timer)
  timer = null
  const cur = JSON.stringify(state.template)
  if (cur === last) return
  undoStack.push(last)
  if (undoStack.length > MAX_STEPS) undoStack.shift()
  redoStack.length = 0
  last = cur
  writeDraft(cur)
  syncHistory()
}

/** Starts the history from the template in place (the draft), then records its changes. */
export function initHistory() {
  last = JSON.stringify(state.template)
  syncHistory()
  watch(() => state.template, () => {
    if (paused) return
    clearTimeout(timer)
    timer = setTimeout(checkpoint, STEP_DELAY)
  }, { deep: true })
}

/** Suspends the recording of steps (drag in progress); every pause must be followed by resumeHistory. */
export function pauseHistory() { paused++ }
export function resumeHistory() {
  paused = Math.max(0, paused - 1)
  if (!paused) checkpoint()
}

// Starts a new history from the current template: after opening a template or "save as", undo never goes
// back to another template, whose library origin (and revision) is no longer the one kept by the editor
export function resetHistory() {
  clearTimeout(timer)
  timer = null
  undoStack.length = 0
  redoStack.length = 0
  last = JSON.stringify(state.template)
  writeDraft(last)
  syncHistory()
}

function restore(s) {
  state.template = JSON.parse(s)
  writeDraft(s)
  const ids = new Set(state.template.elements.map((e) => e.id))
  state.ui.selected = state.ui.selected.filter((id) => ids.has(id))
  syncHistory()
}

export function undo() {
  checkpoint()
  if (!undoStack.length) return
  redoStack.push(last)
  last = undoStack.pop()
  restore(last)
}

export function redo() {
  checkpoint()
  if (!redoStack.length) return
  undoStack.push(last)
  last = redoStack.pop()
  restore(last)
}
