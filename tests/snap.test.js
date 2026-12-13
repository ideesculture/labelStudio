import { describe, it, expect } from 'vitest'
import { bestSnap, gridSnap, snapTargets, snapMove, snapEdge } from '../src/lib/snap.js'

describe('lib/snap bestSnap', () => {
  it('returns null when no target is within the threshold', () => {
    expect(bestSnap([10], [20, 30], 2)).toBeNull()
  })

  it('returns the offset to the closest target', () => {
    expect(bestSnap([10], [11.5, 9], 2)).toEqual({ d: -1, t: 9 })
  })

  it('compares every reference with every target', () => {
    // references: left edge, centre, right edge of a box
    const s = bestSnap([0, 5, 10], [10.4, 4], 1)
    expect(s.t).toBe(10.4)
    expect(s.d).toBeCloseTo(0.4)
  })

  it('accepts a target exactly at the threshold', () => {
    expect(bestSnap([0], [2], 2)).toEqual({ d: 2, t: 2 })
  })
})

describe('lib/snap targets and snapping', () => {
  const label = { width: 60, height: 40, safety: 2 }
  const el = (id, x, y, w, h, extra = {}) => ({ id, x, y, w, h, ...extra })

  it('offers the label edges and centre, the safety margin and the other visible elements', () => {
    const t = snapTargets(label, [el('a', 10, 5, 20, 10), el('b', 1, 1, 1, 1, { hidden: true }), el('c', 3, 3, 4, 4)], new Set(['c']))
    expect(t.xs).toEqual([0, 30, 60, 2, 58, 10, 20, 30])
    expect(t.ys).toEqual([0, 20, 40, 2, 38, 5, 10, 15])
  })

  it('leaves out the safety margin when there is none', () => {
    expect(snapTargets({ ...label, safety: 0 }, [], new Set()).xs).toEqual([0, 30, 60])
  })

  it('snaps a moved box by its edges or its centre to the closest guide', () => {
    const targets = { xs: [30], ys: [0] }
    // box 10 wide moved to x = 24.6: its centre (29.6) is 0.4 from the guide at 30
    const r = snapMove({ x: 20, y: 10, w: 10, h: 4 }, 4.6, 0, targets, { threshold: 1, guides: true, grid: 0 })
    expect(r.dx).toBeCloseTo(5)
    expect(r.dy).toBe(0)
    expect(r.guides).toEqual([{ axis: 'x', pos: 30 }])
  })

  it('falls back to the grid for its top-left corner, and does nothing without guides nor grid', () => {
    const targets = { xs: [100], ys: [100] }
    const r = snapMove({ x: 0, y: 0, w: 10, h: 4 }, 2.3, 1.6, targets, { threshold: 1, guides: true, grid: 1 })
    expect(r).toEqual({ dx: 2, dy: 2, guides: [] })
    expect(snapMove({ x: 0, y: 0, w: 10, h: 4 }, 2.3, 1.6, { xs: [2], ys: [2] }, { threshold: 1, guides: false, grid: 0 }))
      .toEqual({ dx: 2.3, dy: 1.6, guides: [] })
  })

  it('snaps an edge to a guide, otherwise to the grid', () => {
    expect(snapEdge(9.7, [10], { threshold: 0.5, guides: true, grid: 2 })).toEqual({ v: 10, guide: 10 })
    expect(snapEdge(9.7, [12], { threshold: 0.5, guides: true, grid: 2 })).toEqual({ v: 10, guide: null })
    expect(snapEdge(9.7, [10], { threshold: 0.5, guides: false, grid: 0 })).toEqual({ v: 9.7, guide: null })
    expect(gridSnap(7.4, 0.5)).toBe(7.5)
  })
})
