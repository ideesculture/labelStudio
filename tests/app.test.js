// Start-up of the application in plugin mode (App.vue): installation screen without any reading of the
// plugin tables while the schema is not usable, print screen otherwise, and from the installation to the
// print screen without reloading the page. The API is a stubbed fetch.
import { describe, it, expect, vi, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

// Messages to the host page: the screen shown when each one is sent
const hostPosts = vi.hoisted(() => [])
vi.mock('../src/lib/host.js', async (importOriginal) => {
  const m = await importOriginal()
  const shownScreen = () => ['pscreen', 'install'].find((c) => document.querySelector('#app > .' + c)) || null
  return { ...m, postToParent: (type) => hostPosts.push({ type, screen: shownScreen() }) }
})

const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 5))
const schemaOf = (state) => ({ state, version: 1, latest: 1, pending: [], missingTables: [], history: [] })

let calls
let app
let stopApp // removes the window listeners of the start-up (router)
let server // state of the plugin tables on the server

async function start(schema, hash) {
  localStorage.clear()
  window.LABELSTUDIO_BOOT = {
    apiBase: '/api', csrfToken: 'x', user: { id: 5, groups: [] },
    rights: { print: true, editTemplates: true, manageShared: true, configure: true },
    schema: schemaOf(schema), engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
  }
  history.replaceState(null, '', location.pathname + hash)
  vi.resetModules()
  calls = []
  server = { schema }
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
    calls.push(action)
    if (action === 'Migrate') {
      server.schema = 'ok'
      return json({ ok: true, data: {} })
    }
    if (action === 'Status') return json({ ok: true, data: { schema: schemaOf(server.schema), engine: { state: 'ok' } } })
    if (action === 'Templates') return json({ ok: true, data: [], meta: { total: 0 } })
    return json({ ok: true, data: { fields: [], records: [] } })
  }))
  const App = (await import('../src/App.vue')).default
  // The screens are loaded on demand (defineAsyncComponent): their modules are read beforehand, so that the
  // loading done by App.vue does not depend on the speed of the transformation of the files
  await Promise.all([import('../src/components/PrintScreen.vue'), import('../src/components/InstallScreen.vue')])
  hostPosts.length = 0
  stopApp = (await import('../src/startup.js')).initApp()
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(App)
  app.mount('#app')
  await flush()
  await flush()
}

const shown = (cls) => !!document.querySelector('#app > .' + cls)
// Waits until the screen is shown (loaded on demand), 10 s at most
async function shownSoon(cls) {
  for (let i = 0; i < 2000 && !shown(cls); i++) await flush()
  return shown(cls)
}
// Waits for the "ready" message to the host page, 10 s at most
async function readyPost() {
  for (let i = 0; i < 2000 && !hostPosts.some((p) => p.type === 'ready'); i++) await flush()
  return hostPosts.find((p) => p.type === 'ready')
}
const tableReadings = () => calls.filter((a) => a === 'Fields' || a === 'Records')

afterEach(async () => {
  stopApp()
  await flush()
  app.unmount()
  vi.unstubAllGlobals()
  delete window.LABELSTUDIO_BOOT
})

describe('App start-up', () => {
  for (const [schema, hash] of [['absent', '#/imprimer'], ['outdated', '#/imprimer'], ['error', '#/editeur']]) {
    it(`shows the installation screen without reading the plugin tables (schema ${schema})`, async () => {
      await start(schema, hash)
      expect(await shownSoon('install')).toBe(true)
      expect(tableReadings()).toEqual([])
    })
  }

  it('shows the print screen when the plugin is usable', async () => {
    await start('ok', '#/imprimer')
    expect(await shownSoon('pscreen')).toBe(true)
    expect(calls).toContain('Templates')
  })

  it('tells the host page it is ready only once the screen is shown', async () => {
    await start('ok', '#/imprimer')
    expect(await readyPost()).toEqual({ type: 'ready', screen: 'pscreen' })
    await start('absent', '#/imprimer')
    expect(await readyPost()).toEqual({ type: 'ready', screen: 'install' })
  })

  it('announces the messages: errors at once, the others when idle', async () => {
    await start('ok', '#/imprimer')
    expect(await shownSoon('pscreen')).toBe(true)
    const { toast } = await import('../src/toast.js')
    const polite = document.querySelector('[aria-live="polite"]')
    const assertive = document.querySelector('[aria-live="assertive"]')
    expect(polite.getAttribute('aria-atomic')).toBe('true')
    toast('Template saved')
    await flush()
    expect(polite.textContent).toContain('Template saved')
    expect(assertive.textContent).not.toContain('Template saved')
    toast('The template could not be saved.', 'error')
    await flush()
    expect(assertive.textContent).toContain('The template could not be saved.')
    // the live regions stay in the page, so that the next message is announced
    expect(document.querySelector('[aria-live="polite"]')).toBe(polite)
  })

  it('goes from the installation to the print screen without reloading the page', async () => {
    await start('absent', '#/imprimer')
    const install = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Install')
    install.click()
    await flush()
    await flush()
    await flush()
    expect(calls).toContain('Migrate')
    // usable now: the selection, the library and the field catalogue are read
    expect(calls).toContain('Templates')
    expect(calls).toContain('Fields')
    const { go } = await import('../src/router.js')
    go('print')
    await flush()
    await flush()
    expect(await shownSoon('pscreen')).toBe(true)
  })
})
