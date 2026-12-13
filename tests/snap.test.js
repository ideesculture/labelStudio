import { describe, it, expect } from 'vitest'
import { bestSnap } from '../src/lib/snap.js'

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
