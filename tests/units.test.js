import { describe, it, expect, vi, afterEach } from 'vitest'
import { clamp, round, fmt } from '../src/lib/units.js'

// lib/units in the language of the host page (the number format is chosen when lib/i18n.js is loaded)
async function unitsIn(locale) {
  window.LABELSTUDIO_BOOT = { locale }
  vi.resetModules()
  return import('../src/lib/units.js')
}

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.resetModules()
})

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

  it('formats with a decimal comma in French, without useless zeros', async () => {
    const u = await unitsIn('fr_FR')
    expect(u.fmt(1.5)).toBe('1,5')
    expect(u.fmt(2)).toBe('2')
    expect(u.fmt(3.14159, 3)).toBe('3,142')
    expect(u.fmtMm(70)).toBe('70 mm')
    expect(u.fmtMm(63.54)).toBe('63,5 mm')
    expect(u.fmt(1234.5)).toBe('1234,5')
  })

  it('formats with a decimal point in English', async () => {
    const u = await unitsIn('en_GB')
    expect(u.fmt(1.5)).toBe('1.5')
    expect(u.fmt(3.14159, 3)).toBe('3.142')
    expect(u.fmtMm(63.54)).toBe('63.5 mm')
    expect(u.fmt(1234.5)).toBe('1234.5')
  })

  it('formats with a decimal point for the locale the host page sends to non-French users (en_US)', async () => {
    const u = await unitsIn('en_US')
    expect(u.fmt(1.5)).toBe('1.5')
    expect(u.fmtMm(63.54)).toBe('63.5 mm')
  })

  it('never shows a negative zero', async () => {
    const u = await unitsIn('fr_FR')
    expect(u.fmt(-0.001)).toBe('0')
    expect(u.fmt(-1.26, 1)).toBe('-1,3')
  })

  it('formats missing values as an empty string', () => {
    expect(fmt(null)).toBe('')
    expect(fmt(undefined)).toBe('')
    expect(fmt(Number.NaN)).toBe('')
  })

  it('reads a number typed with a comma or a point, in French and in English', async () => {
    for (const locale of ['fr_FR', 'en_GB']) {
      const { parseNumber } = await unitsIn(locale)
      expect(parseNumber('2,5')).toBe(2.5)
      expect(parseNumber('2.5')).toBe(2.5)
      expect(parseNumber(' 1 2,5 ')).toBe(12.5)
      expect(parseNumber('-3,25')).toBe(-3.25)
      expect(parseNumber('\u22123,25')).toBe(-3.25)
      expect(parseNumber('150 %')).toBe(150)
      // comma and point together: the last one is the decimal separator, the other one separates thousands
      expect(parseNumber('1,234.5')).toBe(1234.5)
      expect(parseNumber('1.234,5')).toBe(1234.5)
      expect(parseNumber('1,234,567.25')).toBe(1234567.25)
      expect(parseNumber('abc')).toBeNull()
      expect(parseNumber('')).toBeNull()
    }
  })
})
