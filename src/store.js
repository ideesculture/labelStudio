// Editor store: single entry point of the editor modules (src/editor/) for the components ('../store').
//   editor/state.js           template being edited, interface state, display preferences
//   editor/draft.js           local draft and its origin (owner, library version)
//   editor/history.js         undo history
//   editor/snapshot.js        comparison and copies of the template that leave its images aside
//   editor/selection.js       selected elements
//   editor/elements.js        element actions (add, images, align, order…)
//   editor/document.js        library documents (open, save, rename…), file import and export, field catalogue
//   editor/previewRecords.js  preview records, test sheet
// Messages (toast) are in toast.js, shared with the other screens.
import { initUiPrefs } from './editor/state.js'
import { loadDraft } from './editor/draft.js'
import { initHistory } from './editor/history.js'
import { initDocument } from './editor/document.js'
import { initPreviewRecords } from './editor/previewRecords.js'

export { state } from './editor/state.js'
export { history, checkpoint, pauseHistory, resumeHistory, undo, redo } from './editor/history.js'
export { selectedEls, selectedEl, select, toggleSelect, selectAll, bbox } from './editor/selection.js'
export {
  addField, IMAGE_MAX_BYTES, registerImage, removeImage, imageById, addImage, setElementType, removeSelected, duplicateSelected, nudge,
  align, distribute, reorder, moveElement, setLabelSize,
} from './editor/elements.js'
export { canon } from './editor/snapshot.js'
export {
  defaultTemplate, dirty, canSaveInPlace, initLibrary, openTemplate, newTemplate, saveCurrent, saveAs,
  renameCurrent, renameInLibrary, removeInLibrary, exportTemplate, importTemplate,
} from './editor/document.js'
export { records, printSheet } from './editor/previewRecords.js'
export { library } from './lib/library.js'

/**
 * Start-up of the editor (startup.js): display preferences, then the draft of the previous session, then the
 * undo history from that draft; plugin: preview records and field catalogue, both waiting for the selection
 * of the host page (read by App.vue once the plugin is usable).
 */
export function initStore() {
  initUiPrefs()
  const pristine = loadDraft()
  initHistory()
  initPreviewRecords()
  initDocument({ pristine })
}
