// Screen whose file cannot be loaded (network failure, plugin updated while the page was open): a translated
// message with "Reload the page", the error in the plugin log without the address of the file, and the host
// page told the application is ready once the message is shown.
import { describe, it, expect, vi, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

vi.mock('../src/components/PrintScreen.vue', () => {
  throw new TypeError('Failed to fetch dynamically imported module')
})
const hostPosts = vi.hoisted(() => [])
vi.mock('../src/lib/host.js', async (importOriginal) => {
  const m = await importOriginal()
  return { ...m, postToParent: (type) => hostPosts.push({ type, error: !!document.querySelector('.screen-error') }) }
})

const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 5))
let logs
let app
let stopApp

afterEach(async () => {
  if (!app) return
  stopApp()
  await flush()
  app.unmount()
  app = null
  vi.unstubAllGlobals()
  delete window.LABELSTUDIO_BOOT
})

describe('screen that cannot be loaded', () => {
  it('keeps only the file name of the addresses quoted by the error, and no stack frames', async () => {
    const { withoutUrls } = await import('../src/screens.js')
    const e = withoutUrls(new TypeError('Failed to fetch dynamically imported module: https://ca.example.org/index.php/labelStudio/LsAssets/Get/assets/PrintScreen-Abc12345.js'))
    expect(e).toBeInstanceOf(TypeError)
    expect(e.message).toBe('Failed to fetch dynamically imported module: PrintScreen-Abc12345.js')
    expect(e.stack).toBe('TypeError: ' + e.message)
  })

  it('shows a translated message with “Reload the page”, logs the error and then tells the host page', async () => {
    localStorage.clear()
    window.LABELSTUDIO_BOOT = {
      apiBase: '/api', csrfToken: 'x', user: { id: 5, groups: [] }, locale: 'fr_FR',
      rights: { print: true, editTemplates: true, manageShared: true, configure: true },
      schema: { state: 'ok', version: 1, latest: 1, pending: [], missingTables: [], history: [] },
      engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
    }
    history.replaceState(null, '', location.pathname + '#/imprimer')
    vi.resetModules() // language read at load time, from LABELSTUDIO_BOOT
    logs = []
    vi.stubGlobal('fetch', vi.fn(async (url, init) => {
      const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
      if (action === 'Log') logs.push(JSON.parse(init.body).data)
      if (action === 'Templates') return json({ ok: true, data: [], meta: { total: 0 } })
      return json({ ok: true, data: { fields: [], records: [] } })
    }))
    const App = (await import('../src/App.vue')).default
    const { installErrorHandlers } = await import('../src/errors.js')
    stopApp = (await import('../src/startup.js')).initApp()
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
