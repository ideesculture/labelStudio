// Drag with the pointer followed on the window (move, resize and selection frame of the label canvas). The
// window listeners exist only during a drag, and the drag always ends cleanly: release, pointercancel (pointer
// taken away by the system), a new drag started while the release of the previous one was never received,
// or the component unmounted in the middle of a drag. A drag that pauses the undo history (a move or a resize
// makes a single step) always resumes it when it ends.
import { onBeforeUnmount } from 'vue'
import { pauseHistory, resumeHistory } from '../store'

/**
 * o.onMove(drag, event): pointer moved during the drag
 * o.onRelease(drag, event): pointer released or taken away, just before the end of the drag
 * o.onEnd(drag): drag ended, whatever the reason
 * drag is the object given to begin, which the callbacks may change.
 */
export function usePointerDrag(o) {
  let current = null // { drag, pausesHistory }

  function onMove(e) {
    if (current) o.onMove(current.drag, e)
  }
  // Pointer released (pointerup) or taken away by the system (pointercancel)
  function onUp(e) {
    if (!current) return
    o.onRelease?.(current.drag, e)
    end()
  }

  /** Starts a drag (a drag still in progress is ended first); pausesHistory: one undo step for the whole drag. */
  function begin(drag, { pausesHistory = false } = {}) {
    end()
    current = { drag, pausesHistory }
    if (pausesHistory) pauseHistory()
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  /** Ends the drag in progress, if any: listeners removed, history resumed. */
  function end() {
    if (!current) return
    const { drag, pausesHistory } = current
    current = null
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    if (pausesHistory) resumeHistory()
    o.onEnd?.(drag)
  }

  onBeforeUnmount(end)
  return { begin, end }
}
