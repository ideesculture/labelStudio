// Local storage in the plugin: purge of what earlier versions left, draft removed when the application is closed
// (kept on a session expiry), every access protected (full or refused storage).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const PLUGIN_BOOT = {
  apiBase: '/api', csrfToken: 'x', user: { id: 5, groups: [] },
  rights: { print: true, editTemplates: true, manageShared: false, configure: false },
  schema: { state: 'ok' }, engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
}
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
let stopApp

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
  history.replaceState(null, '', location.pathname)
  vi.stubGlobal('fetch', vi.fn(async () => json({ ok: true, data: { fields: [], groups: [], records: [] } })))
})

afterEach(() => {
  stopApp?.()
  stopApp = null
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  delete window.LABELSTUDIO_BOOT
})

const draftKeys = () => ['labelstudio.template.v1', 'labelstudio.template.origin.v1'].filter((k) => localStorage.getItem(k) !== null)

describe('local storage of the plugin', () => {
  it('removes the copy of the server library left by earlier versions', async () => {
    localStorage.setItem('labelstudio.library.v1', JSON.stringify([{ id: 's1', name: 'Shared template' }]))
    window.LABELSTUDIO_BOOT = structuredClone(PLUGIN_BOOT)
    const { initApp } = await import('../src/startup.js')
    stopApp = initApp()
    expect(localStorage.getItem('labelstudio.library.v1')).toBeNull()
  })

  it('leaves the library of the demo alone', async () => {
    localStorage.setItem('labelstudio.library.v1', '[]')
    const { initApp } = await import('../src/startup.js')
    stopApp = initApp()
    expect(localStorage.getItem('labelstudio.library.v1')).toBe('[]')
  })

  // Plugin started with a template opened from the library (no unsaved change), its draft written
  async function pluginWithSavedTemplate() {
    window.LABELSTUDIO_BOOT = structuredClone(PLUGIN_BOOT)
    const { initApp } = await import('../src/startup.js')
    const store = await import('../src/store.js')
    const { writeDraft } = await import('../src/editor/draft.js')
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    stopApp = initApp()
    store.openTemplate({ ...createDefaultTemplate(), id: 's1', name: 'Saved template' })
    writeDraft(JSON.stringify(store.state.template))
    expect(store.dirty.value).toBe(false)
    expect(draftKeys()).toHaveLength(2)
    vi.spyOn(window, 'parent', 'get').mockReturnValue({ postMessage: vi.fn() })
    return { store, writeDraft, host: await import('../src/lib/host.js'), api: (await import('../src/lib/api.js')).api }
  }

  it('removes a draft without unsaved changes when the application is closed, not when the session expires', async () => {
    const { host, api } = await pluginWithSavedTemplate()
    fetch.mockImplementation(async () => ({ status: 401, headers: new Headers({ 'Content-Type': 'text/html' }) }))
    await expect(api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    expect(draftKeys()).toHaveLength(2)
    await host.closeApp()
    expect(draftKeys()).toEqual([])
  })

  it('removes a draft without unsaved changes on the way back to Providence', async () => {
    const { host } = await pluginWithSavedTemplate()
    host.navigateTo('/index.php/editor/objects/ObjectEditor/Edit/object_id/1')
    expect(draftKeys()).toEqual([])
  })

  it('keeps a draft with unsaved changes when the application is closed from another screen than the editor', async () => {
    const { store, writeDraft, host } = await pluginWithSavedTemplate()
    // changed in the editor, not saved; then the print screen: no guard of the editor any more
    store.state.template.name = 'Changed, not saved'
    writeDraft(JSON.stringify(store.state.template))
    expect(store.dirty.value).toBe(true)
    expect(await host.closeApp()).toBe(true)
    expect(draftKeys()).toHaveLength(2)
    host.navigateTo('/index.php')
    expect(draftKeys()).toHaveLength(2)
    expect(JSON.parse(localStorage.getItem('labelstudio.template.v1')).name).toBe('Changed, not saved')
  })

  it('keeps the draft when the closing is cancelled, and in the demo', async () => {
    window.LABELSTUDIO_BOOT = structuredClone(PLUGIN_BOOT)
    const { initApp } = await import('../src/startup.js')
    const { writeDraft } = await import('../src/editor/draft.js')
    const { closeApp, setCloseGuard } = await import('../src/lib/host.js')
    stopApp = initApp()
    vi.spyOn(window, 'parent', 'get').mockReturnValue({ postMessage: vi.fn() })
    writeDraft('{}')
    setCloseGuard(() => false)
    expect(await closeApp()).toBe(false)
    expect(draftKeys()).toHaveLength(2)
    setCloseGuard(null)

    stopApp()
    delete window.LABELSTUDIO_BOOT
    vi.resetModules()
    const demo = await import('../src/startup.js')
    const demoDraft = await import('../src/editor/draft.js')
    const demoHost = await import('../src/lib/host.js')
    stopApp = demo.initApp()
    demoDraft.writeDraft('{}')
    await demoHost.closeApp()
    expect(draftKeys()).toHaveLength(2)
  })

  it('keeps working when the storage refuses to write or read', async () => {
    const refuse = (name) => () => { throw new DOMException('refused', name) }
    vi.stubGlobal('localStorage', { getItem: refuse('SecurityError'), setItem: refuse('QuotaExceededError'), removeItem: refuse('SecurityError') })
    const storage = await import('../src/lib/storage.js')
    expect(storage.writeItem('k', 'v')).toBe(false)
    expect(storage.readItem('k')).toBeNull()
    const { initApp } = await import('../src/startup.js')
    const { state } = await import('../src/store.js')
    expect(() => { stopApp = initApp() }).not.toThrow()
    state.ui.view = 'sheet'
    await Promise.resolve()
    const library = await import('../src/lib/library.js')
    await expect(library.localStorageAdapter.writeAll([])).rejects.toThrow(/storage full or unavailable/)
  })
})
