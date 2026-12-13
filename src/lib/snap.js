// Snapping helpers of the label editor: smart guides (edges and centres of the label and of the other
// elements) and grid. All positions in mm.

/**
 * Closest snap between reference positions and target positions, within a threshold (all in mm).
 * Returns { d, t }: the offset to apply and the target reached, or null when nothing is close enough.
 */
export function bestSnap(refs, targets, thr) {
  let best = null
  for (const r of refs) {
    for (const target of targets) {
      const d = target - r
      if (Math.abs(d) <= thr && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, t: target }
    }
  }
  return best
}

/** Position on the grid closest to v. */
export const gridSnap = (v, step) => Math.round(v / step) * step

/**
 * Positions the elements snap to: edges and centre of the label, safety margin, edges and centre of every
 * visible element whose id is not in exclude (the elements being moved or resized).
 * Returns { xs, ys }.
 */
export function snapTargets(label, elements, exclude) {
  const W = label.width
  const H = label.height
  const s = label.safety
  const xs = [0, W / 2, W]
  const ys = [0, H / 2, H]
  if (s > 0) { xs.push(s, W - s); ys.push(s, H - s) }
  for (const e of elements) {
    if (exclude.has(e.id) || e.hidden) continue
    xs.push(e.x, e.x + e.w / 2, e.x + e.w)
    ys.push(e.y, e.y + e.h / 2, e.y + e.h)
  }
  return { xs, ys }
}

/**
 * Snapping options. threshold: distance (mm) under which a guide attracts; guides: smart guides on;
 * grid: grid step (mm) when snapping to the grid, 0 otherwise.
 * @typedef {{ threshold: number, guides: boolean, grid: number }} SnapOptions
 */

/**
 * Snapping of a box moved by (dx, dy) from its start position: on each axis, its edges or its centre on the
 * closest smart guide, otherwise its top-left corner on the grid.
 * Returns the offset to apply and the guides to show: { dx, dy, guides: [{ axis, pos }] }.
 * @param {{ x: number, y: number, w: number, h: number }} box
 * @param {number} dx
 * @param {number} dy
 * @param {{ xs: number[], ys: number[] }} targets
 * @param {SnapOptions} o
 */
export function snapMove(box, dx, dy, targets, o) {
  const guides = []
  const x = box.x + dx
  const y = box.y + dy
  const sx = o.guides ? bestSnap([x, x + box.w / 2, x + box.w], targets.xs, o.threshold) : null
  if (sx) { dx += sx.d; guides.push({ axis: 'x', pos: sx.t }) } else if (o.grid) dx += gridSnap(x, o.grid) - x
  const sy = o.guides ? bestSnap([y, y + box.h / 2, y + box.h], targets.ys, o.threshold) : null
  if (sy) { dy += sy.d; guides.push({ axis: 'y', pos: sy.t }) } else if (o.grid) dy += gridSnap(y, o.grid) - y
  return { dx, dy, guides }
}

/**
 * Snapping of one edge (resizing) at position v: on the closest smart guide among targets (positions on the
 * same axis), otherwise on the grid. Returns { v, guide }: the snapped position, and the position of the guide
 * to show (null when the edge did not snap to a guide).
 * @param {number} v
 * @param {number[]} targets
 * @param {SnapOptions} o
 */
export function snapEdge(v, targets, o) {
  if (o.guides) {
    const s = bestSnap([v], targets, o.threshold)
    if (s) return { v: s.t, guide: s.t }
  }
  return { v: o.grid ? gridSnap(v, o.grid) : v, guide: null }
}
