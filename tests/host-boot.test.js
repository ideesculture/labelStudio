// Start-up data of the host page: read from one JSON data element, refused when malformed or of another origin
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { clearBoot, json, setBoot } from './helpers.js'

// Any element the page could hold, valid or not
const element = (text, type = 'application/json') => {
  const el = document.createElement('script')
  el.id = 'labelstudio-boot'
  el.setAttribute('type', type)
  el.textContent = text
  document.head.appendChild(el)
  return el
}

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  clearBoot()
})

describe('start-up data of the host page', () => {
  it('reads the JSON data element', async () => {
    element(JSON.stringify({ apiBase: '/json', csrfToken: 'tok', locale: 'fr_FR' }))
    const { readHostBoot } = await import('../src/lib/hostBoot.js')
    expect(readHostBoot()).toEqual({ apiBase: '/json', csrfToken: 'tok', locale: 'fr_FR' })
  })

  it('refuses an unreadable element, one of another type, or several elements with its id', async () => {
    const { loadHostBoot, readHostBoot } = await import('../src/lib/hostBoot.js')
    const bad = element('{ not json')
    expect(loadHostBoot()).toMatchObject({ boot: null, error: expect.stringMatching(/valid JSON/) })
    expect(readHostBoot()).toBeNull()
    bad.remove()
    element('[]')
    expect(loadHostBoot().error).toMatch(/does not hold an object/)
    clearBoot()
    const js = element(JSON.stringify({ apiBase: '/js' }), 'text/javascript')
    expect(loadHostBoot().error).toMatch(/not a JSON data script/)
    js.remove()
    element(JSON.stringify({ apiBase: '/api' }))
    const clobber = document.createElement('img')
    clobber.id = 'labelstudio-boot'
    document.body.appendChild(clobber)
    expect(loadHostBoot().error).toMatch(/several elements/)
    clobber.remove()
    expect(loadHostBoot()).toEqual({ boot: { apiBase: '/api' }, error: null })
  })

  it('is not fooled by named elements replacing document methods', async () => {
    element(JSON.stringify({ apiBase: '/api' }))
    const form = document.createElement('form')
    form.setAttribute('name', 'getElementById')
    document.body.appendChild(form)
    const { loadHostBoot } = await import('../src/lib/hostBoot.js')
    expect(loadHostBoot().boot).toEqual({ apiBase: '/api' })
    form.remove()
  })

  it('refuses addresses of another origin: the CSRF token never leaves the site', async () => {
    const { loadHostBoot } = await import('../src/lib/hostBoot.js')
    for (const [key, value] of [
      ['apiBase', 'https://evil.example/api'], ['apiBase', '//evil.example/api'], ['printBase', 'https://evil.example/print'],
      ['fontsBase', 'http://evil.example/'], ['fontsBase', 'javascript:alert(1)'], ['returnUrl', 'https://evil.example/'], ['apiBase', 42],
      ['apiBase', 'blob:' + location.origin + '/0f3e'], ['printBase', 'data:text/javascript,1'],
    ]) {
      setBoot({ apiBase: '/api', [key]: value })
      expect(loadHostBoot(), key + ' = ' + value).toMatchObject({ boot: null, error: expect.stringContaining(key) })
    }
    setBoot({ apiBase: '/ca/index.php/labelStudio/LsApi', printBase: location.origin + '/print', returnUrl: null })
    expect(loadHostBoot().error).toBeNull()
  })

  it('does not start the application on refused start-up data, nor the plugin build without any', async () => {
    setBoot({ apiBase: 'https://evil.example/api', csrfToken: 'tok' })
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const api = await import('../src/lib/api.js')
    expect(api.apiMode).toBe(false)
    expect(api.bootError).toMatch(/apiBase/)
    document.body.innerHTML = '<div id="app"></div>'
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const { startApp } = await import('../src/startup.js')
    const mount = vi.fn()
    expect(await startApp(mount)).toBe(false)
    expect(mount).not.toHaveBeenCalled()
    expect(document.querySelector('.start-error').textContent).toMatch(/cannot start/)
    expect(fetch).not.toHaveBeenCalled()

    clearBoot()
    vi.resetModules()
    vi.stubEnv('MODE', 'production')
    const { loadHostBoot } = await import('../src/lib/hostBoot.js')
    expect(loadHostBoot()).toEqual({ boot: null, error: 'no start-up data from the host page' })
    vi.unstubAllEnvs()
    expect(loadHostBoot()).toEqual({ boot: null, error: null })
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('starts the plugin mode, the language and the token from the element', async () => {
    element(JSON.stringify({ apiBase: '/api', csrfToken: 'tok', locale: 'fr_FR', context: {} }))
    const { boot, apiMode, api } = await import('../src/lib/api.js')
    const { lang } = await import('../src/lib/i18n.js')
    expect(apiMode).toBe(true)
    expect(boot.apiBase).toBe('/api')
    expect(boot.csrfToken).toBeUndefined()
    expect(lang).toBe('fr')
    const fetch = vi.fn(async () => json({ ok: true, data: {} }))
    vi.stubGlobal('fetch', fetch)
    await api.post('Log', {})
    expect(fetch.mock.calls[0][1].headers['X-CSRF-Token']).toBe('tok')
    vi.unstubAllGlobals()
  })
})
