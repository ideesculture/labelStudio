// Demo library and draft in the local storage
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createDefaultTemplate } from '../src/lib/template.js'

const LS_LIB = 'labelstudio.library.v1'
const LS_TPL = 'labelstudio.template.v1'
const LS_ORIGIN = 'labelstudio.template.origin.v1'

const heldTemplate = (id, scope, name) => ({ ...createDefaultTemplate(), id, scope, name })
const entry = (id, scope, name) => ({ id, name, scope, template: heldTemplate(id, scope, name) })

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
})

describe('demo library', () => {
  it('starts with examples in each space', async () => {
    const { loadLibrary } = await import('../src/lib/library.js')
    await loadLibrary()
    expect([...new Set(JSON.parse(localStorage.getItem(LS_LIB)).map((e) => e.scope))].sort()).toEqual(['global', 'group', 'user'])
  })

  it('reads an unknown scope as a personal template, and skips an unusable entry', async () => {
    localStorage.setItem(LS_LIB, JSON.stringify([entry('m1', 'other', 'Kept'), null, { id: 'm2', name: 'No template', scope: 'user' }]))
    const { loadLibrary, library, byScope } = await import('../src/lib/library.js')
    await loadLibrary()
    expect(library.items.map((e) => e.id)).toEqual(['m1'])
    expect(byScope('user')[0].template.scope).toBe('user')
  })
})

describe('demo draft', () => {
  it('reopens clean, linked to its library entry', async () => {
    const saved = entry('m2', 'user', 'Mine')
    localStorage.setItem(LS_LIB, JSON.stringify([saved]))
    localStorage.setItem(LS_TPL, JSON.stringify(saved.template))
    localStorage.setItem(LS_ORIGIN, JSON.stringify({ user: null, instance: 'demo', id: 'm2', serverId: null, revision: null }))
    const store = await import('../src/store.js')
    store.initStore()
    await store.initLibrary()
    expect(store.state.template).toMatchObject({ id: 'm2', scope: 'user', name: 'Mine' })
    expect(store.dirty.value).toBe(false)
    expect(store.canSaveInPlace.value).toBe(true)
  })

  it('keeps a template read from a file as a file', async () => {
    localStorage.setItem(LS_TPL, JSON.stringify(heldTemplate(null, 'file', 'From a file')))
    const store = await import('../src/store.js')
    store.initStore()
    expect(store.state.template.scope).toBe('file')
  })
})
