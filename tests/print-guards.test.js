// Guards of the printing and of the start-up in the plugin: browser too old for printing by itself (no fallback
// that a strict CSP would refuse), printing frame never waited for endlessly, engine not loaded in time, library
// read again after a change that may have been carried out.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const renderJs = fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 5))
const BOOT = {
  apiBase: '/api', csrfToken: 'x', printBase: '/print', fontsBase: '/fonts/', user: { id: 5, groups: [] },
  rights: { print: true, editTemplates: true, manageShared: false, configure: false },
  settings: { singlePageEngine: 'browser' }, schema: { state: 'ok' }, engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
}
// A window that has what the plugin needs to print by itself
const modernWindow = () => ({
  CSSStyleSheet: class { replaceSync() {} },
  Document: class { get adoptedStyleSheets() { return [] } },
  FontFace: class {},
  document: { fonts: { add() {} } },
})

let calls
beforeEach(() => {
  vi.resetModules()
  new Function(renderJs).call(window)
  localStorage.clear()
  calls = []
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
    calls.push(action)
    if (action === 'Records') return json({ ok: true, data: { records: [{ id: 1, type: 'obj', title: 'One', values: {} }] } })
    return json({ ok: true, data: {} })
  }))
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('browser too old to print by itself (plugin)', () => {
  it('is detected from the missing constructed style sheets or FontFace API, with a translated message', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    const { browserTooOld } = await import('../src/lib/engine.js')
    expect(browserTooOld(/** @type {any} */ (modernWindow()))).toBeNull()
    for (const missing of ['CSSStyleSheet', 'FontFace', 'Document']) {
      const win = modernWindow()
      delete win[missing]
      expect(browserTooOld(/** @type {any} */ (win))).toBe('This browser is too old to show and print the labels directly: update it. The PDF made by the server is still available.')
    }
    const fr = (await import('../src/locale/fr/index.js')).default
    expect(fr['This browser is too old to show and print the labels directly: update it. The PDF made by the server is still available.']).toMatch(/trop ancien/)
  })

  it('is not a concern of the demo, which runs the bundled copies', async () => {
    const { browserTooOld } = await import('../src/lib/engine.js')
    expect(browserTooOld(/** @type {any} */ ({ document: {} }))).toBeNull()
  })

  it('stops the printing by the browser before anything is prepared', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT) // the test DOM has no FontFace API: too old
    const { printLabels } = await import('../src/lib/printing.js')
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const append = vi.spyOn(document.body, 'appendChild')
    const tpl = createDefaultTemplate()
    await expect(printLabels({ template: tpl, sheet: tpl.sheet, records: [{ _id: 1 }], table: 'ca_objects', context: 'set' }))
      .rejects.toMatchObject({ code: 'BROWSER_TOO_OLD', message: expect.stringMatching(/too old/) })
    expect(append).not.toHaveBeenCalled()
    expect(calls).toEqual([])
  })

  it('disables the printing button of the print screens, the PDF staying available', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    const vue = await import('vue')
    const { selection } = await import('../src/lib/selection.js')
    Object.assign(selection, { ready: true, table: 'ca_objects', ids: [1], count: 1, kind: 'set', title: 'Set' })
    const { usePrintSession } = await import('../src/composables/usePrintSession.js')
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const template = vue.ref(null)
    let session
    const app = vue.createApp({
      setup() {
        session = usePrintSession({ template, entry: vue.computed(() => null), fromFile: vue.computed(() => false), device: 'desktop', resetCopies: true, failMessage: 'Failed', where: 'test' })
        return () => null
      },
    })
    document.body.innerHTML = '<div id="app"></div>'
    app.mount('#app')
    expect(session.browserBlocked.value).toBeNull() // no template chosen yet
    const tpl = createDefaultTemplate()
    tpl.fields = { 'ca_objects.idno': { label: 'Number', kind: 'bundle', bundle: 'ca_objects.idno' } }
    template.value = tpl
    await flush()
    expect(session.total.value).toBeGreaterThan(0)
    expect(session.browserBlocked.value).toMatch(/too old/)
    calls.length = 0
    await session.run(false)
    expect(calls).toEqual([])
    app.unmount()
  })
})

describe('browser too old, alternatives through the server (plugin)', () => {
  const jobsDone = () => fetch.mockImplementation(async (url) => {
    const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
    calls.push(action)
    if (action === 'Records') return json({ ok: true, data: { records: [{ id: 1, type: 'obj', title: 'One', values: {} }] } })
    if (action === 'Jobs') return json({ ok: true, data: { id: 'j1', status: 'done', pages: 1, labelsTotal: 1 } })
    return json({ ok: true, data: {} })
  })

  it('tells nothing at start-up: no message while nothing is printed', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    const { initFonts } = await import('../src/lib/engine.js')
    const { activeToast } = await import('../src/toast.js')
    initFonts('/fonts/')
    expect(activeToast.value).toBeNull()
    expect(document.getElementById('ls-font-faces')).toBeNull()
  })

  it('prints through the server on the tablet, its single button staying active', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    jobsDone()
    vi.spyOn(window, 'open').mockReturnValue(/** @type {any} */ ({ closed: false }))
    const vue = await import('vue')
    const { selection } = await import('../src/lib/selection.js')
    Object.assign(selection, { ready: true, table: 'ca_objects', ids: [1], count: 1, kind: 'set', title: 'Set' })
    const { usePrintSession } = await import('../src/composables/usePrintSession.js')
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const template = vue.ref(null)
    let session
    const app = vue.createApp({
      setup() {
        session = usePrintSession({ template, entry: vue.computed(() => null), fromFile: vue.computed(() => false), device: 'tablet',
          resetCopies: false, failMessage: 'Failed', where: 'test', serverWhenBlocked: true })
        return () => null
      },
    })
    document.body.innerHTML = '<div id="app"></div>'
    app.mount('#app')
    const tpl = createDefaultTemplate()
    tpl.fields = { 'ca_objects.idno': { label: 'Number', kind: 'bundle', bundle: 'ca_objects.idno' } }
    template.value = tpl
    await flush()
    expect(session.browserBlocked.value).toMatch(/too old/)
    calls.length = 0
    const append = vi.spyOn(document.body, 'appendChild')
    await session.run(false)
    expect(calls).toEqual(['Jobs'])
    expect(window.open).toHaveBeenCalled()
    expect(append).not.toHaveBeenCalled()
    app.unmount()
  })

  it('prints the test sheet of the editor through the server, and says so next to its button', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    jobsDone()
    vi.spyOn(window, 'open').mockReturnValue(/** @type {any} */ ({ closed: false }))
    const { printSheet } = await import('../src/editor/previewRecords.js')
    const { activeToast } = await import('../src/toast.js')
    const append = vi.spyOn(document.body, 'appendChild')
    await printSheet()
    expect(calls).toContain('Jobs')
    expect(append).not.toHaveBeenCalled()
    expect(activeToast.value).toMatchObject({ kind: 'info' })
    append.mockRestore()

    const vue = await import('vue')
    const SheetProps = (await import('../src/components/props/SheetProps.vue')).default
    document.body.innerHTML = '<div id="app"></div>'
    const app = vue.createApp(SheetProps)
    app.mount('#app')
    expect(document.querySelector('.browser-old').textContent).toMatch(/too old/)
    expect(document.querySelector('.print-box .btn.primary').disabled).toBe(false)
    app.unmount()
  })
})

describe('printing frame', () => {
  it('is not waited for endlessly', async () => {
    const printing = await import('../src/lib/printing.js')
    printing.FRAME_READY.timeoutMs = 20
    // the frame never loads
    vi.spyOn(document.body, 'appendChild').mockImplementation((el) => el)
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const tpl = createDefaultTemplate()
    await expect(printing.browserPrint({ template: tpl, sheet: tpl.sheet, records: [] })).rejects.toMatchObject({ code: 'FRAME_TIMEOUT' })
  })
})

describe('start-up', () => {
  it('shows an error screen when the engine is not loaded in time', async () => {
    delete window.LabelStudioPrint
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    document.body.innerHTML = '<div id="app"></div>'
    // the scripts of the engine never load
    vi.spyOn(document.head, 'appendChild').mockImplementation((el) => el)
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const { startApp } = await import('../src/startup.js')
    const mount = vi.fn()
    expect(await startApp(mount, 20)).toBe(false)
    expect(mount).not.toHaveBeenCalled()
    expect(document.querySelector('.start-error').textContent).toMatch(/print engine could not be loaded/)
  })
})

describe('library change without an answer in time', () => {
  it('reads the library again before reporting the error', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(BOOT)
    vi.useFakeTimers()
    const saved = { id: 7, revision: 1, scope: 'user', name: 'Saved after all', table: 'ca_objects', editable: true, updatedOn: '2026-12-13T10:00:00Z',
      template: { schemaVersion: 2, name: 'Saved after all', label: { width: 70, height: 37 }, elements: [] } }
    fetch.mockImplementation((url, init) => {
      const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
      calls.push(action)
      if (action === 'TemplateSave') return new Promise((resolve, reject) => init.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError'))))
      return Promise.resolve(json({ ok: true, data: action === 'Templates' ? [saved] : {}, meta: { total: 1 } }))
    })
    const library = await import('../src/lib/library.js')
    const { TIMEOUTS } = await import('../src/lib/api.js')
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const saving = library.saveToLibrary({ ...createDefaultTemplate(), name: 'Saved after all' }, 'personal').catch((e) => e)
    await vi.advanceTimersByTimeAsync(TIMEOUTS.TemplateSave)
    const err = await saving
    expect(err).toMatchObject({ code: 'NETWORK', details: { maybeDone: true } })
    expect(calls).toEqual(['TemplateSave', 'Templates'])
    expect(library.library.items.map((e) => e.name)).toEqual(['Saved after all'])
  })
})
