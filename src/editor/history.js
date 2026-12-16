// Undo history; each step is also saved as the local draft. Images are kept apart from the JSON and shared by the
// steps that did not change them: 200 steps must not hold 200 copies of base64 images
import { reactive, watch } from 'vue'
import { state } from './state.js'
import { writeDraft } from './draft.js'
import { copyImages, sameImages } from './snapshot.js'

const MAX_STEPS = 200
// Changes closer together than this make a single step (typing, dragging)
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

function snapshot(previous) {
  const { images, ...rest } = state.template
  const kept = previous && sameImages(images, previous.images) ? previous.images : copyImages(images)
  return { json: JSON.stringify(rest), images: kept }
}

function syncHistory() {
  history.canUndo = undoStack.length > 0
  history.canRedo = redoStack.length > 0
}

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

/** From the draft in place. */
export function initHistory() {
  last = snapshot(null)
  syncHistory()
  watch(() => state.template, () => {
    if (paused) return
    clearTimeout(timer)
    timer = setTimeout(checkpoint, STEP_DELAY)
  }, { deep: true })
}

/** Every pause must be followed by resumeHistory. */
export function pauseHistory() { paused++ }
export function resumeHistory() {
  paused = Math.max(0, paused - 1)
  if (!paused) checkpoint()
}

// After opening a template or "save as": undo must not go back to a template of another library origin
export function resetHistory() {
  clearTimeout(timer)
  timer = null
  undoStack.length = 0
  redoStack.length = 0
  last = snapshot(null)
  writeDraft(JSON.stringify(state.template))
  syncHistory()
}

/** The images are copied, so that the step stays as it was. */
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
