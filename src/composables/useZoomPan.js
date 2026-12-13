// Zoom and panning of a scrolling view, shared by the label canvas and the sheet preview: zoom steps,
// zoom around a point (buttons, Ctrl + wheel), fit to the view, panning with the space bar or the middle
// button. The zoom commands of the keyboard shortcuts (zoomCommands) are exposed by the view to the editor screen.
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { PX_PER_MM as PX, clamp } from '../lib/units'

export const ZOOM_MIN = 0.1
export const ZOOM_MAX = 8
// Zoom steps of the label canvas (default); a view may give its own list (o.steps)
export const ZOOM_STEPS = [0.1, 0.125, 0.167, 0.25, 0.333, 0.5, 0.667, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8]

/** Next zoom step above (dir > 0) or below the current zoom; the current zoom at either end. */
export function nextZoomStep(current, dir, steps = ZOOM_STEPS) {
  const next = dir > 0 ? steps.find((s) => s > current + 1e-3) : [...steps].reverse().find((s) => s < current - 1e-3)
  return next ?? current
}

/** Zoom factor of a wheel event (lines or pixels). */
export function wheelZoomFactor(e) {
  return Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0022))
}

/** Zoom showing a content of size (mm) whole in a view of size (px) less a margin (px), rounded to 1 %. */
export function fitZoom(view, content, margin) {
  const nz = Math.min((view.w - margin.x) / (content.w * PX), (view.h - margin.y) / (content.h * PX))
  return Math.round(clamp(nz, ZOOM_MIN, ZOOM_MAX) * 100) / 100
}

/**
 * o.viewport: ref of the scrolling element
 * o.zoom: writable ref of the zoom
 * o.steps: zoom steps of the buttons and shortcuts (default ZOOM_STEPS)
 * o.anchor(v, px, py): called before a zoom change with the point (px, py), in px from the top left corner
 *   of the viewport, that must stay in place; returns the function that scrolls it back under that point
 *   once the new zoom is rendered
 * o.content(): size to fit, in mm ({w, h}); o.fitMargin: {x, y} in px; o.afterFit(v): scrolling after a fit
 * o.onScroll(): called after the view was scrolled by code (optional)
 * o.panWhen(e): true when this pointer down starts panning
 */
export function useZoomPan(o) {
  function zoomTo(nz, cx, cy) {
    const v = o.viewport.value
    if (!v) return
    const r = v.getBoundingClientRect()
    const px = (cx ?? r.left + r.width / 2) - r.left
    const py = (cy ?? r.top + r.height / 2) - r.top
    const back = o.anchor(v, px, py)
    o.zoom.value = clamp(nz, ZOOM_MIN, ZOOM_MAX)
    nextTick(() => {
      back()
      o.onScroll?.()
    })
  }
  function stepZoom(dir) {
    zoomTo(nextZoomStep(o.zoom.value, dir, o.steps || ZOOM_STEPS))
  }
  function fit() {
    const v = o.viewport.value
    if (!v) return
    const r = v.getBoundingClientRect()
    o.zoom.value = fitZoom({ w: r.width, h: r.height }, o.content(), o.fitMargin)
    nextTick(() => {
      o.afterFit(v)
      o.onScroll?.()
    })
  }
  function onWheel(e) {
    if (!(e.ctrlKey || e.metaKey)) return
    e.preventDefault()
    zoomTo(o.zoom.value * wheelZoomFactor(e), e.clientX, e.clientY)
  }

  /* ---------- Panning ---------- */
  const panning = ref(false)
  let pan = null
  /** Starts panning when o.panWhen(e) allows it; returns true if it started. */
  function startPan(e) {
    if (!o.panWhen(e)) return false
    e.preventDefault()
    endPan()
    const v = o.viewport.value
    pan = { x: e.clientX, y: e.clientY, sl: v.scrollLeft, st: v.scrollTop }
    panning.value = true
    window.addEventListener('pointermove', panMove)
    window.addEventListener('pointerup', endPan)
    window.addEventListener('pointercancel', endPan)
    return true
  }
  function panMove(e) {
    const v = o.viewport.value
    if (!pan || !v) return
    v.scrollLeft = pan.sl - (e.clientX - pan.x)
    v.scrollTop = pan.st - (e.clientY - pan.y)
  }
  function endPan() {
    window.removeEventListener('pointermove', panMove)
    window.removeEventListener('pointerup', endPan)
    window.removeEventListener('pointercancel', endPan)
    pan = null
    panning.value = false
  }

  onMounted(() => nextTick(fit))
  onBeforeUnmount(endPan)

  // Commands of the keyboard shortcuts (Ctrl 0, Ctrl 1, Ctrl +, Ctrl −), exposed by the view (defineExpose)
  const zoomCommands = { fit, actual: () => zoomTo(1), zoomIn: () => stepZoom(1), zoomOut: () => stepZoom(-1) }

  return { zoomTo, stepZoom, fit, onWheel, startPan, panning, zoomCommands }
}
