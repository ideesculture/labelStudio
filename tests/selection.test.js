// lib/selection.js in plugin mode, with a stubbed fetch
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { clearBoot, json, setBoot } from './helpers.js'

let mod

beforeEach(async () => {
  setBoot({ apiBase: '/api', csrfToken: 'x', context: {} })
  vi.resetModules()
  mod = await import('../src/lib/selection.js')
  Object.assign(mod.selection, { ids: [1, 2, 3], table: 'ca_objects', records: [], recordsKey: null, loading: false, recordsError: null })
})

afterEach(() => {
  clearBoot()
  vi.unstubAllGlobals()
})

describe('lib/selection loadRecords', () => {
  it('ends the reading of a template without fields (no request)', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    await mod.loadRecords({ id: null, fields: {} })
    expect(fetch).not.toHaveBeenCalled()
    expect(mod.selection.loading).toBe(false)
    expect(mod.selection.records.map((r) => r._id)).toEqual([1, 2, 3])
  })

  it('reads the values of the template fields', async () => {
    const records = [1, 2, 3].map((id) => ({ id, type: 'obj', title: 'R' + id, values: { 'ca_objects.idno': 'N' + id } }))
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => json({ ok: true, data: { records } })),
    )
    await mod.loadRecords({ id: null, fields: { 'ca_objects.idno': { label: 'Number', kind: 'bundle' } } })
    expect(mod.selection.loading).toBe(false)
    expect(mod.selection.records.map((r) => r['ca_objects.idno'])).toEqual(['N1', 'N2', 'N3'])
    expect(mod.selection.recordsError).toBeNull()
  })

  it('reports a reading error locally and empties the records', async () => {
    mod.selection.records = [{ _id: 9 }]
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => json({ ok: false, error: { code: 'INTERNAL', message: 'Boom' } })),
    )
    await mod.loadRecords({ id: null, fields: { 'ca_objects.idno': { label: 'Number', kind: 'bundle' } } })
    expect(mod.selection.loading).toBe(false)
    expect(mod.selection.records).toEqual([])
    expect(mod.selection.recordsError.message).toBe('Boom')
    expect(mod.selection.error).toBeNull()
  })
})
