// Resizing of an element of the label editor by one of its eight handles (geometry only, in mm).
import { round } from './units.js'

/**
 * New box of an element resized by the handle dir ('n', 'e', 'se'…) moved by (dx, dy) from its start box r0.
 * o.type: type of the element; o.shift: Shift held; o.snap(v, axis): optional snapping of a moved edge
 * ('x' or 'y'), returning { v, guide } (guide: position of the guide to show, or null).
 * Proportions are kept always for QR codes (kept square), by default for images (Shift frees them), and for
 * the other elements only while Shift is held. Minimum size: 0.2 mm for a line, 1 mm otherwise.
 * Returns { x, y, w, h } rounded to 0.01 mm, and the guides to show.
 * @param {{ x: number, y: number, w: number, h: number }} r0
 * @param {string} dir
 * @param {number} dx
 * @param {number} dy
 * @param {{ type: string, shift?: boolean, snap?: (v: number, axis: string) => { v: number, guide: number | null } }} o
 */
export function resizeBox(r0, dir, dx, dy, o) {
  let x1 = r0.x
  let y1 = r0.y
  let x2 = r0.x + r0.w
  let y2 = r0.y + r0.h
  const guides = []
  const edge = (v, axis) => {
    if (!o.snap) return v
    const res = o.snap(v, axis)
    if (res.guide != null) guides.push({ axis, pos: res.guide })
    return res.v
  }
  if (dir.includes('w')) x1 = edge(x1 + dx, 'x')
  if (dir.includes('e')) x2 = edge(x2 + dx, 'x')
  if (dir.includes('n')) y1 = edge(y1 + dy, 'y')
  if (dir.includes('s')) y2 = edge(y2 + dy, 'y')
  const min = o.type === 'line' ? 0.2 : 1
  if (x2 - x1 < min) { if (dir.includes('w')) x1 = x2 - min; else x2 = x1 + min }
  if (y2 - y1 < min) { if (dir.includes('n')) y1 = y2 - min; else y2 = y1 + min }
  const keepRatio = o.type === 'qr' || (o.type === 'image' ? !o.shift : !!o.shift)
  const ar = o.type === 'qr' ? 1 : r0.w / r0.h
  // Side handle of an image or a QR code: the other dimension follows, centred on the original box
  if (keepRatio && dir.length === 1 && (o.type === 'image' || o.type === 'qr')) {
    if (dir === 'e' || dir === 'w') {
      const nh = (x2 - x1) / ar
      const cy = r0.y + r0.h / 2
      y1 = cy - nh / 2
      y2 = cy + nh / 2
    } else {
      const nw = (y2 - y1) * ar
      const cx = r0.x + r0.w / 2
      x1 = cx - nw / 2
      x2 = cx + nw / 2
    }
  }
  // Corner handle: the larger of the two changes wins, the opposite corner stays in place
  if (keepRatio && dir.length === 2) {
    let nw = x2 - x1
    let nh = y2 - y1
    if (nw / nh > ar) nh = nw / ar; else nw = nh * ar
    if (dir.includes('w')) x1 = x2 - nw; else x2 = x1 + nw
    if (dir.includes('n')) y1 = y2 - nh; else y2 = y1 + nh
  }
  return { x: round(x1), y: round(y1), w: round(x2 - x1), h: round(y2 - y1), guides }
}
