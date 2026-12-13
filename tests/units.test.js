import { describe, it, expect } from 'vitest'
import { clamp, round, fmt, fmtMm } from '../src/lib/units.js'

describe('lib/units', () => {
  it('clamps a value between two bounds', () => {
    expect(clamp(5, 0, 10)).toBe(5)
    expect(clamp(-1, 0, 10)).toBe(0)
    expect(clamp(12, 0, 10)).toBe(10)
  })

  it('rounds to two decimals by default, or to the given number of decimals', () => {
    expect(round(1.234)).toBe(1.23)
    expect(round(1.236)).toBe(1.24)
    expect(round(1.26, 1)).toBe(1.3)
    expect(round(7, 0)).toBe(7)
  })

  it('formats with a decimal comma and without useless zeros', () => {
    expect(fmt(1.5)).toBe('1,5')
    expect(fmt(2)).toBe('2')
    expect(fmt(3.14159, 3)).toBe('3,142')
    expect(fmtMm(70)).toBe('70 mm')
    expect(fmtMm(63.54)).toBe('63,5 mm')
  })

  it('formats missing values as an empty string', () => {
    expect(fmt(null)).toBe('')
    expect(fmt(undefined)).toBe('')
    expect(fmt(Number.NaN)).toBe('')
  })
})
