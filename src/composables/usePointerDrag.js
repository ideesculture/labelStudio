// Drag followed on the window. It always ends cleanly (release, pointercancel, new drag after a release never received,
// unmount), so that a paused undo history is always resumed
import { onBeforeUnmount } from 'vue'
import { pauseHistory, resumeHistory } from '../store'

/**
 * drag: the object given to begin, which the callbacks may change.
 * o.onMove(drag, event), o.onRelease(drag, event): before the end of the drag, o.onEnd(drag): whatever the reason
 */
export function usePointerDrag(o) {
  let current = null // { drag, pausesHistory }

  function onMove(e) {
    if (current) o.onMove(current.drag, e)
  }
  // pointerup, or pointercancel (pointer taken away by the system)
  function onUp(e) {
    if (!current) return
    o.onRelease?.(current.drag, e)
    end()
  }

  /** Ends a drag still in progress. pausesHistory: one undo step for the whole drag. */
  function begin(drag, { pausesHistory = false } = {}) {
    end()
    current = { drag, pausesHistory }
    if (pausesHistory) pauseHistory()
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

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
