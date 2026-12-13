// lib/catalog.js in plugin mode: field catalogue of the palette, the API answered by a stubbed fetch whose
// answers are given by each test, in the order it chooses.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const BOOT = {
  apiBase: '/api',
  csrfToken: 'x',
  user: { id: 5, groups: [] },
  rights: { print: true, editTemplates: true, manageShared: true, configure: false },
  schema: { state: 'ok' },
  engine: { state: 'ok' },
  context: {},
}

let requests // fetch calls waiting for an answer: { url, query, resolve }
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const fields = (...keys) => ({ ok: true, data: { fields: keys.map((key, rank) => ({ key, label: key, rank, kind: 'bundle', bundle: key })) } })
const fieldRequests = () => requests.filter((r) => r.action === 'Fields')
const flush = () => new Promise((r) => setTimeout(r, 0))

beforeEach(() => {
  localStorage.clear()
  window.LABELSTUDIO_BOOT = structuredClone(BOOT)
  vi.resetModules()
  requests = []
  vi.stubGlobal(
    'fetch',
    vi.fn((url) => new Promise((resolve) => {
      const u = new URL(String(url), 'http://localhost')
      requests.push({ action: u.pathname.split('/').pop(), query: Object.fromEntries(u.searchParams), resolve })
    })),
  )
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

describe('lib/catalog loadCatalog', () => {
  it('keeps the catalogue of a table without fields once read', async () => {
    const { catalog, loadCatalog } = await import('../src/lib/catalog.js')
    const p = loadCatalog('ca_loans')
    fieldRequests()[0].resolve(json(fields()))
    await p
    expect(catalog.loaded).toBe(true)
    await loadCatalog('ca_loans')
    expect(fieldRequests()).toHaveLength(1)
  })

  it('ignores the answer of an older request', async () => {
    const { catalog, loadCatalog } = await import('../src/lib/catalog.js')
    const first = loadCatalog('ca_objects')
    const second = loadCatalog('ca_entities')
    const [a, b] = fieldRequests()
    b.resolve(json(fields('ca_entities.idno')))
    await second
    a.resolve(json(fields('ca_objects.idno')))
    await first
    expect(catalog.table).toBe('ca_entities')
    expect(catalog.fields.map((f) => f.key)).toEqual(['ca_entities.idno'])
    expect(catalog.loading).toBe(false)
  })

  it('shares the request in progress for the same table and type', async () => {
    const { loadCatalog } = await import('../src/lib/catalog.js')
    const p1 = loadCatalog('ca_objects', 'box')
    const p2 = loadCatalog('ca_objects', 'box')
    expect(fieldRequests()).toHaveLength(1)
    fieldRequests()[0].resolve(json(fields('a')))
    await Promise.all([p1, p2])
  })

  it('reports a failure, drops the fields of the previous table and reads again on retry', async () => {
    const { catalog, loadCatalog, reloadCatalog } = await import('../src/lib/catalog.js')
    let p = loadCatalog('ca_objects')
    fieldRequests()[0].resolve(json(fields('ca_objects.idno')))
    await p
    p = loadCatalog('ca_entities')
    fieldRequests()[1].resolve(json({ ok: false, error: { code: 'INTERNAL', message: 'Boom' } }))
    await p
    expect(catalog.error.message).toBe('Boom')
    expect(catalog.table).toBe('ca_entities')
    expect(catalog.fields).toEqual([])
    p = reloadCatalog()
    expect(fieldRequests()).toHaveLength(3)
    expect(fieldRequests()[2].query.table).toBe('ca_entities')
    fieldRequests()[2].resolve(json(fields('ca_entities.idno')))
    await p
    expect(catalog.error).toBeNull()
    expect(catalog.fields).toHaveLength(1)
  })
})

describe('lib/catalog during a reading', () => {
  it('does not offer the fields of the previous table while another one is read', async () => {
    const { catalog, loadCatalog, paletteGroups } = await import('../src/lib/catalog.js')
    const p = loadCatalog('ca_objects')
    fieldRequests()[0].resolve(json(fields('ca_objects.idno')))
    await p
    expect(paletteGroups.value).toHaveLength(2)
    loadCatalog('ca_entities')
    expect(catalog.loading).toBe(true)
    expect(catalog.fields).toEqual([])
    expect(paletteGroups.value).toHaveLength(1) // the “Other” group only
  })

  it('stays loading, and shares the latest request, when an older answer arrives first', async () => {
    const { catalog, loadCatalog } = await import('../src/lib/catalog.js')
    const first = loadCatalog('ca_objects')
    loadCatalog('ca_entities')
    fieldRequests()[0].resolve(json(fields('ca_objects.idno')))
    await first
    expect(catalog.loading).toBe(true)
    loadCatalog('ca_entities')
    expect(fieldRequests()).toHaveLength(2)
  })
})

describe('store: field catalogue and installation', () => {
  it('asks for nothing before the selection is ready, then reads the catalogue', async () => {
    const store = await import('../src/store.js')
    store.initStore()
    const { selection } = await import('../src/lib/selection.js')
    const { catalog } = await import('../src/lib/catalog.js')
    await flush()
    // not usable yet (installation): App.vue does not read the selection, so selection.ready stays false
    expect(fieldRequests()).toHaveLength(0)
    // installed: App.vue reads the selection
    selection.ready = true
    await flush()
    expect(fieldRequests()).toHaveLength(1)
    fieldRequests()[0].resolve(json(fields('ca_objects.idno')))
    await vi.waitFor(() => expect(catalog.fields.map((f) => f.key)).toEqual(['ca_objects.idno']))
    expect(store.state.template).toBeTruthy()
  })

  it('reads a failed catalogue again when the selection is read again (“Retry” of App.vue)', async () => {
    const store = await import('../src/store.js')
    store.initStore()
    const { selection } = await import('../src/lib/selection.js')
    const { catalog } = await import('../src/lib/catalog.js')
    selection.ready = true
    await flush()
    fieldRequests()[0].resolve(json({ ok: false, error: { code: 'INTERNAL', message: 'Boom' } }))
    await flush()
    expect(catalog.error).not.toBeNull()
    selection.ready = false
    await flush()
    selection.ready = true
    await flush()
    expect(fieldRequests()).toHaveLength(2)
  })
})
