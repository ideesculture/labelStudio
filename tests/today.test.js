// Printed date of the day (lib/fields.js todayText): format of the dateFormat setting of the plugin, as in the
// PDF produced by the server; day/month/year by default, whatever the language and region of the interface.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

async function todayWith(boot) {
  window.LABELSTUDIO_BOOT = boot
  vi.resetModules()
  return (await import('../src/lib/fields.js')).todayText()
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 3, 15, 30))
})
afterEach(() => {
  vi.useRealTimers()
  delete window.LABELSTUDIO_BOOT
  vi.resetModules()
})

describe('todayText', () => {
  it('gives day/month/year in French, American and British English', async () => {
    for (const locale of ['fr_FR', 'en_US', 'en_GB']) expect(await todayWith({ locale })).toBe('03/12/2026')
  })

  it('follows the dateFormat setting of the plugin', async () => {
    const settings = { dateFormat: 'yyyy-MM-dd' }
    expect(await todayWith({ locale: 'en_US', apiBase: '/api', settings })).toBe('2026-12-03')
    expect(await todayWith({ locale: 'fr_FR', apiBase: '/api', settings: { dateFormat: 'dd.MM.yy' } })).toBe('03.12.26')
  })

  it('formats a date like the server (formatToday)', async () => {
    const { formatDate } = await import('../src/lib/fields.js')
    expect(formatDate(new Date(2026, 0, 9), 'dd/MM/yyyy')).toBe('09/01/2026')
    expect(formatDate(new Date(2026, 0, 9), 'MM/dd/yy')).toBe('01/09/26')
  })
})
