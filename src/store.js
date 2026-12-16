// Single entry point of the editor modules (src/editor/) for the components
import { initUiPrefs } from './editor/state.js'
import { loadDraft, clearDraft } from './editor/draft.js'
import { dirty } from './editor/document.js'
import { apiMode } from './lib/api.js'
import { onClose } from './lib/host.js'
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
 * Plugin: on leaving with no unsaved change, the draft is a mere copy of a saved template and is removed. Otherwise it is
 * kept, from any screen; loadDraft checks its owner.
 */
export function initStore() {
  initUiPrefs()
  const pristine = loadDraft()
  if (apiMode) onClose(() => { if (!dirty.value) clearDraft() })
  initHistory()
  initPreviewRecords()
  initDocument({ pristine })
}
