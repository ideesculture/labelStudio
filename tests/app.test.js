// Start-up of the application in plugin mode (App.vue): installation screen without any reading of the
// plugin tables while the schema is not usable, print screen otherwise, and from the installation to the
// print screen without reloading the page. The API is a stubbed fetch.
import { describe, it, expect, vi, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 5))
const schemaOf = (state) => ({ state, version: 1, latest: 1, pending: [], missingTables: [], history: [] })

// Every module instance of the router listens to hashchange: the listeners of the previous instances are
// removed between two tests (vi.resetModules gives a new instance each time)
const hashListeners = []
const addListener = window.addEventListener.bind(window)
window.addEventListener = (type, fn, o) => {
  if (type === 'hashchange') hashListeners.push(fn)
  return addListener(type, fn, o)
}

let calls
let app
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
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(App)
  app.mount('#app')
  await flush()
  await flush()
}

const shown = (cls) => !!document.querySelector('#app > .' + cls)
const tableReadings = () => calls.filter((a) => a === 'Fields' || a === 'Records')

afterEach(async () => {
  for (const fn of hashListeners.splice(0)) window.removeEventListener('hashchange', fn)
  await flush()
  app.unmount()
  vi.unstubAllGlobals()
  delete window.LABELSTUDIO_BOOT
})

describe('App start-up', () => {
  for (const [schema, hash] of [['absent', '#/imprimer'], ['outdated', '#/imprimer'], ['error', '#/editeur']]) {
    it(`shows the installation screen without reading the plugin tables (schema ${schema})`, async () => {
      await start(schema, hash)
      expect(shown('install')).toBe(true)
      expect(tableReadings()).toEqual([])
    })
  }

  it('shows the print screen when the plugin is usable', async () => {
    await start('ok', '#/imprimer')
    expect(shown('pscreen')).toBe(true)
    expect(calls).toContain('Templates')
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
    expect(shown('pscreen')).toBe(true)
  })
})
