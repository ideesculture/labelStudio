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

  it('uses the plural form for zero (plural rules of English)', async () => {
    const { tn } = await import('../src/lib/i18n.js')
    expect(tn('{n} label', '{n} labels', 1)).toBe('1 label')
    expect(tn('{n} label', '{n} labels', 0)).toBe('0 labels')
    expect(tn('{n} label', '{n} labels', 3)).toBe('3 labels')
    expect(tn('{n} record of {x}', '{n} records of {x}', 2, { x: 'set' })).toBe('2 records of set')
    expect(tn('one', 'many', 1.5)).toBe('many')
  })

  it('falls back to English for a language without a dictionary, with a British number and date format', async () => {
    window.LABELSTUDIO_BOOT = { locale: 'de_DE' }
    const { lang, intlLocale, t } = await import('../src/lib/i18n.js')
    expect(lang).toBe('en')
    expect(intlLocale).toBe('en-GB')
    expect(t('Retry')).toBe('Retry')
  })

  it('keeps the British formats for English whatever the region sent by the host page', async () => {
    // the host page sends en_US for every user who is not French
    window.LABELSTUDIO_BOOT = { locale: 'en_US' }
    const { lang, intlLocale } = await import('../src/lib/i18n.js')
    expect(lang).toBe('en')
    expect(intlLocale).toBe('en-GB')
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
    // plural rules of French (Intl.PluralRules): 0 and 1, and the numbers between them, take the singular
    expect(tn('{n} label', '{n} labels', 1)).toBe('1 étiquette')
    expect(tn('one', 'many', 1.5)).toBe('one')
  })

  it('derives the Intl locale from the locale of the host page', async () => {
    window.LABELSTUDIO_BOOT = { locale: 'fr' }
    const { lang, intlLocale } = await import('../src/lib/i18n.js')
    expect(lang).toBe('fr')
    expect(intlLocale).toBe('fr')
  })
})

describe('lib/i18n registry of languages', () => {
  afterEach(() => vi.doUnmock('../src/locale/index.js'))

  it('lists the dictionaries of src/locale/', async () => {
    const { DICTIONARIES } = await import('../src/locale/index.js')
    const fr = (await import('../src/locale/fr/index.js')).default
    expect(DICTIONARIES.fr).toBe(fr)
  })

  it('uses a language added to the registry, with plural forms given by category', async () => {
    // a language with three plural forms (Polish): the second source string is translated by category
    vi.doMock('../src/locale/index.js', () => ({
      DICTIONARIES: {
        pl: {
          Retry: 'Ponów',
          '{n} label': '{n} etykieta',
          '{n} labels': { few: '{n} etykiety', many: '{n} etykiet', other: '{n} etykiety' },
        },
      },
    }))
    window.LABELSTUDIO_BOOT = { locale: 'pl_PL' }
    const { lang, intlLocale, t, tn } = await import('../src/lib/i18n.js')
    expect(lang).toBe('pl')
    expect(intlLocale).toBe('pl-PL')
    expect(t('Retry')).toBe('Ponów')
    expect(tn('{n} label', '{n} labels', 1)).toBe('1 etykieta')
    expect(tn('{n} label', '{n} labels', 3)).toBe('3 etykiety')
    expect(tn('{n} label', '{n} labels', 5)).toBe('5 etykiet')
    expect(tn('{n} label', '{n} labels', 22)).toBe('22 etykiety')
    expect(t('{n} labels', { n: 2 })).toBe('2 etykiety')
  })
})
