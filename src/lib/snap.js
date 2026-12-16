// Smart guides and grid; all positions in mm

/** Returns { d, t }: offset to apply and target reached, or null beyond the threshold thr. */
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

export const gridSnap = (v, step) => Math.round(v / step) * step

/** Edges and centres of the label and of the visible elements not in exclude, and the safety margin. */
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
 * threshold: attraction distance of a guide (mm); guides: smart guides on; grid: step (mm), 0 when off.
 * @typedef {{ threshold: number, guides: boolean, grid: number }} SnapOptions
 */

/**
 * On each axis: edges or centre on the closest guide, otherwise the top-left corner on the grid.
 * Returns { dx, dy, guides: [{ axis, pos }] }.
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
 * Edge on the closest guide, otherwise on the grid. Returns { v, guide }: guide is null when no guide attracted it.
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
