// Each step of the start-up (initApp) has an observable effect: undo history, display preferences, messages of
// the host page (demo); preview records and default template completed from the field catalogue (plugin).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'

const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 0))
let stopApp

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
  history.replaceState(null, '', location.pathname)
})

afterEach(() => {
  stopApp?.()
  stopApp = null
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  delete window.LABELSTUDIO_BOOT
})

describe('start-up of the demo', () => {
  it('records the changes for undo and redo', async () => {
    const { initApp } = await import('../src/startup.js')
    const store = await import('../src/store.js')
    stopApp = initApp()
    vi.useFakeTimers()
    const before = store.state.template.label.width
    store.state.template.label.width = before + 10
    await nextTick()
    vi.advanceTimersByTime(400)
    expect(store.history.canUndo).toBe(true)
    store.undo()
    expect(store.state.template.label.width).toBe(before)
    store.redo()
    expect(store.state.template.label.width).toBe(before + 10)
  })

  it('restores the display preferences of the previous session', async () => {
    localStorage.setItem('labelstudio.ui.v1', JSON.stringify({ view: 'sheet', mode: 'fields', grid: { step: 2 }, smartGuides: false }))
    const { initApp } = await import('../src/startup.js')
    const { state } = await import('../src/store.js')
    stopApp = initApp()
    expect(state.ui).toMatchObject({ view: 'sheet', mode: 'fields', smartGuides: false, grid: { show: true, snap: true, step: 2 } })
  })

  it('answers the close request of the host page', async () => {
    const parent = { postMessage: vi.fn() }
    vi.spyOn(window, 'parent', 'get').mockReturnValue(parent)
    const { initApp } = await import('../src/startup.js')
    stopApp = initApp()
    window.dispatchEvent(new MessageEvent('message', { data: { ns: 'labelstudio', v: 1, type: 'close-request' }, origin: location.origin, source: parent }))
    await vi.waitFor(() => expect(parent.postMessage).toHaveBeenCalled())
    expect(parent.postMessage.mock.calls[0][0]).toMatchObject({ ns: 'labelstudio', type: 'close' })
  })
})

describe('start-up of the plugin', () => {
  let calls
  beforeEach(() => {
    window.LABELSTUDIO_BOOT = {
      apiBase: '/api', csrfToken: 'x', user: { id: 5, groups: [] },
      rights: { print: true, editTemplates: true, manageShared: true, configure: false },
      schema: { state: 'ok' }, engine: { state: 'ok' }, context: { ctx: 'none', table: 'ca_objects' },
    }
    calls = []
    vi.stubGlobal('fetch', vi.fn(async (url, init) => {
      const action = new URL(String(url), 'http://localhost').pathname.split('/').pop()
      calls.push({ action, body: init?.body ? JSON.parse(init.body) : null })
      if (action === 'Fields') {
        const fields = ['ca_objects.idno', 'ca_objects.preferred_labels'].map((key, rank) => ({ key, label: key, rank, kind: 'bundle', bundle: key }))
        return json({ ok: true, data: { fields } })
      }
      if (action === 'Records') return json({ ok: true, data: { records: [{ id: 7, type: 'obj', title: 'Seven', values: {} }] } })
      return json({ ok: true, data: {} })
    }))
  })

  it('reads the preview records once the selection is known', async () => {
    const { initApp } = await import('../src/startup.js')
    const { records } = await import('../src/store.js')
    const { selection } = await import('../src/lib/selection.js')
    stopApp = initApp()
    await flush()
    expect(calls.filter((c) => c.action === 'Records')).toHaveLength(0)
    selection.ready = true
    await vi.waitFor(() => expect(records[0]._title).toBe('Seven'))
    expect(calls.find((c) => c.action === 'Records').body).toMatchObject({ table: 'ca_objects', sample: 10 })
  })

  it('gives the default template its fields once the catalogue is known', async () => {
    const { initApp } = await import('../src/startup.js')
    const { state } = await import('../src/store.js')
    const { selection } = await import('../src/lib/selection.js')
    stopApp = initApp()
    expect(state.template.elements.map((e) => e.source).filter(Boolean)).toEqual([])
    selection.ready = true
    await vi.waitFor(() => expect(state.template.elements.map((e) => e.source)).toContain('ca_objects.idno'))
    expect(state.template.fields['ca_objects.preferred_labels']).toMatchObject({ kind: 'bundle' })
  })

  it('leaves the default template alone when it was edited before the catalogue arrived', async () => {
    const { initApp } = await import('../src/startup.js')
    const { state } = await import('../src/store.js')
    const { selection } = await import('../src/lib/selection.js')
    const { catalog } = await import('../src/lib/catalog.js')
    stopApp = initApp()
    state.template.name = 'Mine'
    selection.ready = true
    await vi.waitFor(() => expect(catalog.fields).toHaveLength(2))
    await flush()
    expect(state.template.name).toBe('Mine')
    expect(state.template.elements.map((e) => e.source)).not.toContain('ca_objects.idno')
  })
})
