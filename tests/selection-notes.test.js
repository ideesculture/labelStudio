// Records and fields the server could not read (plugin): records left out of the selection (Selection: denied;
// Records: missing and denied) and fields of the template printed empty (Records: fieldErrors), counted by
// usePrintSession and shown on the print screens (computer and tablet).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 5))

let vue
let app
let selection
let session
beforeEach(async () => {
  localStorage.clear()
  window.LABELSTUDIO_BOOT = {
    apiBase: '/api', csrfToken: 'x', user: { id: 5, groups: [] }, locale: 'en_GB',
    rights: { print: true, editTemplates: true, manageShared: true, configure: true },
    schema: { state: 'ok', version: 1, latest: 1 }, engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
  }
  vi.resetModules()
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
    if (action === 'Records') {
      return json({ ok: true, data: {
        table: 'ca_objects', records: [{ id: 1, type: 'art', title: 'One', values: { 'ca_objects.secret': '' } }],
        denied: [2], missing: [3], fieldErrors: { 'ca_objects.secret': 'Access denied' },
      } })
    }
    return json({ ok: true, data: [] })
  }))
  vue = await import('vue')
  ;({ selection } = await import('../src/lib/selection.js'))
  Object.assign(selection, { ready: true, table: 'ca_objects', ids: [1, 2, 3], count: 3, denied: 2, kind: 'set', title: 'Set' })
})
afterEach(() => {
  app?.unmount()
  app = null
  vi.unstubAllGlobals()
  delete window.LABELSTUDIO_BOOT
})

async function withSession() {
  const { usePrintSession } = await import('../src/composables/usePrintSession.js')
  const { createDefaultTemplate } = await import('../src/lib/template.js')
  const template = vue.ref(null)
  app = vue.createApp({
    setup() {
      session = usePrintSession({
        template, entry: vue.computed(() => null), fromFile: vue.computed(() => false), device: 'desktop',
        resetCopies: true, failMessage: 'Failed', where: 'test',
      })
      return () => null
    },
  })
  document.body.innerHTML = '<div id="app"></div>'
  app.mount('#app')
  const tpl = createDefaultTemplate()
  tpl.fields = { 'ca_objects.secret': { label: 'Secret note', kind: 'bundle', bundle: 'ca_objects.secret' } }
  return { template, tpl }
}

describe('records and fields the server could not read', () => {
  it('counts the records left out and lists the fields printed empty of the chosen template', async () => {
    const { template, tpl } = await withSession()
    // before a template is chosen: the records left out of the selection only
    expect(session.unavailable.value).toBe(2)
    expect(session.unreadableFields.value).toEqual([])
    template.value = tpl
    await flush()
    await flush()
    expect(session.unavailable.value).toBe(4)
    expect(session.unreadableFields.value).toEqual(['Secret note'])
  })

  it('forgets what the server reported for the previous template', async () => {
    const { template, tpl } = await withSession()
    template.value = tpl
    await flush()
    await flush()
    const other = { ...tpl, fields: { 'ca_objects.idno': { label: 'Number', kind: 'bundle', bundle: 'ca_objects.idno' } } }
    fetch.mockImplementation(async () => json({ ok: true, data: { table: 'ca_objects', records: [], denied: [], missing: [], fieldErrors: {} } }))
    template.value = other
    await flush()
    await flush()
    expect(session.unavailable.value).toBe(2)
    expect(session.unreadableFields.value).toEqual([])
  })

  it('clears what the server reported while the records are read, and keeps it cleared after a failure', async () => {
    const { loadRecords } = await import('../src/lib/selection.js')
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const tpl = createDefaultTemplate()
    tpl.fields = { 'ca_objects.other': { label: 'Other', kind: 'bundle', bundle: 'ca_objects.other' } }
    Object.assign(selection, { fieldErrors: { 'ca_objects.old': 'Access denied' }, missing: 3, recordsKey: null })
    let fail
    fetch.mockImplementation(() => new Promise((resolve, reject) => { fail = reject }))
    const loading = loadRecords(tpl)
    expect(selection.loading).toBe(true)
    expect(selection.fieldErrors).toEqual({})
    expect(selection.missing).toBe(0)
    fail(new Error('down'))
    await loading
    expect(selection.recordsError).toBeTruthy()
    expect(selection.fieldErrors).toEqual({})
    expect(selection.missing).toBe(0)
  })

  it('shows the records left out on the print screen, before a template is chosen', async () => {
    const PrintScreen = (await import('../src/components/PrintScreen.vue')).default
    document.body.innerHTML = '<div id="app"></div>'
    app = vue.createApp(PrintScreen)
    app.mount('#app')
    await flush()
    const notes = [...document.querySelectorAll('.note.warn')].map((n) => n.textContent.trim())
    expect(notes).toContain('2 records of the selection cannot be read (deleted, or not allowed): they will not be printed.')
  })

  it('shows the records left out on the tablet screen', async () => {
    const TabletScreen = (await import('../src/components/TabletScreen.vue')).default
    selection.denied = 1
    document.body.innerHTML = '<div id="app"></div>'
    app = vue.createApp(TabletScreen)
    app.mount('#app')
    await flush()
    const notes = [...document.querySelectorAll('.err')].map((n) => n.textContent.trim())
    expect(notes).toContain('1 record of the selection cannot be read (deleted, or not allowed): it will not be printed.')
  })

  it('shows nothing when the server left nothing out', async () => {
    const PrintScreen = (await import('../src/components/PrintScreen.vue')).default
    selection.denied = 0
    document.body.innerHTML = '<div id="app"></div>'
    app = vue.createApp(PrintScreen)
    app.mount('#app')
    await flush()
    expect(document.body.textContent).not.toContain('cannot be read')
  })
})
