import { describe, it, expect, vi, afterEach } from 'vitest'

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.resetModules()
})

describe('lib/i18n in English (no dictionary)', () => {
  it('returns the source string and replaces the placeholders', async () => {
    const { t, lang } = await import('../src/lib/i18n.js')
    expect(lang).toBe('en')
    expect(t('Print labels')).toBe('Print labels')
    expect(t('{n} labels on {p} pages', { n: 12, p: 2 })).toBe('12 labels on 2 pages')
  })

  it('leaves an unknown placeholder as it is', async () => {
    const { t } = await import('../src/lib/i18n.js')
    expect(t('Hello {name} {other}', { name: 'Ada' })).toBe('Hello Ada {other}')
  })

  it('uses the plural form for zero', async () => {
    const { tn } = await import('../src/lib/i18n.js')
    expect(tn('{n} label', '{n} labels', 1)).toBe('1 label')
    expect(tn('{n} label', '{n} labels', 0)).toBe('0 labels')
    expect(tn('{n} label', '{n} labels', 3)).toBe('3 labels')
    expect(tn('{n} record of {x}', '{n} records of {x}', 2, { x: 'set' })).toBe('2 records of set')
  })
})

describe('lib/i18n in French (locale given by the host page)', () => {
  it('translates and uses the singular form for zero', async () => {
    window.LABELSTUDIO_BOOT = { locale: 'fr_FR' }
    const { t, tn, lang, intlLocale } = await import('../src/lib/i18n.js')
    expect(lang).toBe('fr')
    expect(intlLocale).toBe('fr-FR')
    expect(t('Retry')).toBe('Réessayer')
    expect(tn('{n} label', '{n} labels', 0)).toBe('0 étiquette')
    expect(tn('{n} label', '{n} labels', 2)).toBe('2 étiquettes')
  })
})
