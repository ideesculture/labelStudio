// Screen file that cannot be loaded: translated message, error logged without the file address, "ready" still sent
import { describe, it, expect, vi, afterEach } from 'vitest'
import { createApp } from 'vue'
import { actionOf, clearBoot, json, loadPrintEngine, setBoot, trackListeners } from './helpers.js'

loadPrintEngine()

vi.mock('../src/components/PrintScreen.vue', () => {
  throw new TypeError('Failed to fetch dynamically imported module')
})
const hostPosts = vi.hoisted(() => [])
vi.mock('../src/lib/host.js', async (importOriginal) => {
  const m = await importOriginal()
  return { ...m, postToParent: (type) => hostPosts.push({ type, error: !!document.querySelector('.screen-error') }) }
})

const flush = () => new Promise((r) => setTimeout(r, 5))
let logs
let app
let stopListeners

afterEach(async () => {
  if (!app) return
  await flush()
  stopListeners()
  app.unmount()
  app = null
  vi.unstubAllGlobals()
  clearBoot()
})

describe('screen that cannot be loaded', () => {
  it('keeps only the file name of the addresses quoted by the error, and no stack frames', async () => {
    const { withoutAddress } = await import('../src/screens.js')
    const e = withoutAddress(new TypeError('Failed to fetch dynamically imported module: https://ca.example.org/index.php/labelStudio/LsAssets/Get/assets/PrintScreen-Abc12345.js'))
    expect(e).toBeInstanceOf(TypeError)
    expect(e.message).toBe('Failed to fetch dynamically imported module: PrintScreen-Abc12345.js')
    expect(e.stack).toBe('TypeError: ' + e.message)
  })

  it('shows a translated message with “Reload the page”, logs the error and then tells the host page', async () => {
    localStorage.clear()
    setBoot({
      apiBase: '/api', csrfToken: 'x', user: { id: 5, groups: [] }, locale: 'fr_FR',
      rights: { print: true, editTemplates: true, manageShared: true, configure: true },
      schema: { state: 'ok', version: 1, latest: 1, pending: [], missingTables: [], history: [] },
      engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
    })
    history.replaceState(null, '', location.pathname + '#/imprimer')
    vi.resetModules() // language read at load time
    logs = []
    vi.stubGlobal('fetch', vi.fn(async (url, init) => {
      const action = actionOf(url)
      if (action === 'Log') logs.push(JSON.parse(init.body).data)
      if (action === 'Templates') return json({ ok: true, data: [], meta: { total: 0 } })
      return json({ ok: true, data: { fields: [], records: [] } })
    }))
    const App = (await import('../src/App.vue')).default
    const { installErrorHandlers } = await import('../src/errors.js')
    stopListeners = trackListeners()
    ;(await import('../src/startup.js')).initApp()
    document.body.innerHTML = '<div id="app"></div>'
    app = createApp(App)
    installErrorHandlers(app)
    app.mount('#app')
    for (let i = 0; i < 2000 && !hostPosts.some((p) => p.type === 'ready'); i++) await flush()

    const screen = document.querySelector('.screen-error')
    expect(screen).not.toBeNull()
    expect(screen.textContent).toContain('Cet écran n\'a pas pu être chargé.')
    expect(screen.textContent).not.toContain('https://')
    expect(screen.querySelector('button').textContent).toBe('Recharger la page')
    expect(hostPosts.find((p) => p.type === 'ready')).toEqual({ type: 'ready', error: true })
    await flush()
    expect(logs.map((l) => l.where)).toEqual(['vue:AsyncComponentWrapper:async component loader'])
  })
})
