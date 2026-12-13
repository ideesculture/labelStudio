// Snapping helpers of the label editor (smart guides).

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
