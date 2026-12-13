// Undo history of the editor: steps of the template, each one also saved as the local draft. A step keeps the
// template as JSON text without its images, and the images apart: an image list that did not change is
// shared by the steps that follow (editor/snapshot.js), so that 200 steps do not keep 200 copies of the
// images (base64) nor serialize them at every change.
import { reactive, watch } from 'vue'
import { state } from './state.js'
import { writeDraft } from './draft.js'
import { copyImages, sameImages } from './snapshot.js'

// Steps kept for undo
const MAX_STEPS = 200
// Changes closer together than this delay (ms) make a single step (typing, dragging)
const STEP_DELAY = 300

/** @typedef {{ json: string, images: object[] | undefined }} Step */

/** @type {Step[]} */
const undoStack = []
/** @type {Step[]} */
const redoStack = []
export const history = reactive({ canUndo: false, canRedo: false })
let last = snapshot(null)
let paused = 0
let timer = null

/** The template in place as a step; the images of the previous step are reused when they did not change. */
function snapshot(previous) {
  const { images, ...rest } = state.template
  const kept = previous && sameImages(images, previous.images) ? previous.images : copyImages(images)
  return { json: JSON.stringify(rest), images: kept }
}

function syncHistory() {
  history.canUndo = undoStack.length > 0
  history.canRedo = redoStack.length > 0
}

/** Records the current template as a step, if it changed since the last one. */
export function checkpoint() {
  clearTimeout(timer)
  timer = null
  const cur = snapshot(last)
  if (cur.json === last.json && cur.images === last.images) return
  undoStack.push(last)
  if (undoStack.length > MAX_STEPS) undoStack.shift()
  redoStack.length = 0
  last = cur
  writeDraft(JSON.stringify(state.template))
  syncHistory()
}

/** Starts the history from the template in place (the draft), then records its changes. */
export function initHistory() {
  last = snapshot(null)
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
  last = snapshot(null)
  writeDraft(JSON.stringify(state.template))
  syncHistory()
}

/** Puts a step back in the editor; its images are copied, so that the step stays as it was. */
function restore(step) {
  const tpl = JSON.parse(step.json)
  if (step.images) tpl.images = copyImages(step.images)
  state.template = tpl
  writeDraft(JSON.stringify(tpl))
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
