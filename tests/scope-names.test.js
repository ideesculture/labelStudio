// Scope names: the interface uses those of the API (global, group, user) plus 'file'. Up to 1.0.0-rc.18 it used
// national, region and personal, written in the editor draft, the demo library and the files of the first
// release: they are converted when read, and only the new names are written.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { normalizeTemplate, createDefaultTemplate, toSchemaV2 } from '../src/lib/template.js'

const LS_LIB = 'labelstudio.library.v1'
const LS_TPL = 'labelstudio.template.v1'
const LS_ORIGIN = 'labelstudio.template.origin.v1'
const OLD = { national: 'global', region: 'group', personal: 'user' }

// A template as the interface held it, under a given library id and scope name
function heldTemplate(id, scope, name) {
  const tpl = normalizeTemplate(createDefaultTemplate())
  return JSON.parse(JSON.stringify({ ...tpl, id, scope, name }))
}
// Library entry as written by 1.0.0-rc.18 (lib/library.js entryOf)
const oldEntry = (id, scope, name) => ({ id, name, scope, updatedAt: 1765000000000, template: heldTemplate(id, scope, name) })
const OLD_LIBRARY = [oldEntry('m1', 'national', 'Shared A'), oldEntry('m2', 'region', 'Group B'), oldEntry('m3', 'personal', 'Mine C')]
// Same entry under the new scope names: nothing else changes
const renamed = (e) => ({ ...e, scope: OLD[e.scope], template: { ...e.template, scope: OLD[e.scope] } })
const LEGACY = /"scope":"(national|region|personal)"/

async function freshDemo() {
  vi.resetModules()
  const library = await import('../src/lib/library.js')
  const store = await import('../src/store.js')
  return { library, store }
}

beforeEach(() => {
  localStorage.clear()
  delete window.LABELSTUDIO_BOOT
})
afterEach(() => vi.restoreAllMocks())

describe('demo library written by 1.0.0-rc.18', () => {
  it('is read under the API scope names, entries and templates alike', async () => {
    localStorage.setItem(LS_LIB, JSON.stringify(OLD_LIBRARY))
    const { library } = await freshDemo()
    await library.loadLibrary()
    expect(library.library.items.map((e) => [e.id, e.scope, e.template.scope])).toEqual([
      ['m1', 'global', 'global'], ['m2', 'group', 'group'], ['m3', 'user', 'user'],
    ])
    expect(library.byScope('global').map((e) => e.id)).toEqual(['m1'])
    expect(library.byScope('group').map((e) => e.id)).toEqual(['m2'])
    expect(library.byScope('user').map((e) => e.id)).toEqual(['m3'])
    expect(library.SCOPES[library.getEntry('m2').scope].icon).toBe('pin')
    expect(library.canWrite(library.getEntry('m3').scope)).toBe(true)
  })

  it('is not rewritten by a mere reading, and written back under the new names only, without loss', async () => {
    const stored = JSON.stringify(OLD_LIBRARY)
    localStorage.setItem(LS_LIB, stored)
    const { library } = await freshDemo()
    await library.loadLibrary()
    expect(localStorage.getItem(LS_LIB)).toBe(stored)
    await library.saveToLibrary(heldTemplate(null, null, 'New one'), 'user')
    const raw = localStorage.getItem(LS_LIB)
    expect(raw).not.toMatch(LEGACY)
    const back = JSON.parse(raw)
    expect(back.slice(0, 3)).toEqual(OLD_LIBRARY.map(renamed))
    expect(back[3].scope).toBe('user')
    // and read again identically
    const again = await freshDemo()
    await again.library.loadLibrary()
    expect(again.library.library.items.slice(0, 3).map(({ id, name, scope }) => ({ id, name, scope })))
      .toEqual(OLD_LIBRARY.map(renamed).map(({ id, name, scope }) => ({ id, name, scope })))
  })

  it('writes the new names when an example template is replaced at reading (migrateDemoTemplate)', async () => {
    localStorage.setItem(LS_LIB, JSON.stringify([oldEntry('m9', 'region', 'MED · Emplacement de tablette')]))
    const { library } = await freshDemo()
    await library.loadLibrary()
    const raw = localStorage.getItem(LS_LIB)
    expect(raw).not.toMatch(LEGACY)
    expect(JSON.parse(raw)[0].scope).toBe('group')
    expect(library.getEntry('m9').scope).toBe('group')
  })

  it('seeds a new demo library under the new names', async () => {
    const { library } = await freshDemo()
    await library.loadLibrary()
    const raw = localStorage.getItem(LS_LIB)
    expect(raw).not.toMatch(LEGACY)
    expect([...new Set(JSON.parse(raw).map((e) => e.scope))].sort()).toEqual(['global', 'group', 'user'])
  })
})

describe('editor draft written by 1.0.0-rc.18 (demo)', () => {
  it('reopens a clean draft clean, linked to its library entry, under the new scope name', async () => {
    const entry = oldEntry('m2', 'region', 'Group B')
    localStorage.setItem(LS_LIB, JSON.stringify([entry]))
    localStorage.setItem(LS_TPL, JSON.stringify(entry.template))
    localStorage.setItem(LS_ORIGIN, JSON.stringify({ user: null, instance: 'demo', id: 'm2', serverId: null, revision: null }))
    const { store } = await freshDemo()
    ;(await import('../src/data/demo.js')).demoSession.admin = true // demo administrator: may save shared templates
    store.initStore()
    await store.initLibrary()
    expect(store.state.template.id).toBe('m2')
    expect(store.state.template.scope).toBe('group')
    expect(store.state.template.name).toBe('Group B')
    expect(store.dirty.value).toBe(false)
    expect(store.canSaveInPlace.value).toBe(true)
    // the next change writes the draft under the new name
    store.state.template.label.width = 50
    store.checkpoint()
    expect(localStorage.getItem(LS_TPL)).not.toMatch(LEGACY)
    expect(JSON.parse(localStorage.getItem(LS_TPL)).scope).toBe('group')
    expect(await store.saveCurrent()).toBe(true)
    expect(localStorage.getItem(LS_LIB)).not.toMatch(LEGACY)
    expect(JSON.parse(localStorage.getItem(LS_LIB))[0]).toMatchObject({ id: 'm2', scope: 'group', template: { scope: 'group', label: { width: 50 } } })
  })

  it('keeps a draft read from a file as a file', async () => {
    localStorage.setItem(LS_TPL, JSON.stringify(heldTemplate(null, 'file', 'From a file')))
    const { store } = await freshDemo()
    store.initStore()
    expect(store.state.template.scope).toBe('file')
  })
})

describe('template files of the first release (version 1, old scope names)', () => {
  // as exported by the first publication: the template of the interface, scope included
  const v1File = (scope) => ({ version: 1, id: 'm7', scope, name: 'Old file', label: { width: 50, height: 30 },
    elements: [{ id: 'a', type: 'text', source: 'free', text: 'A', x: 1, y: 1, w: 10, h: 5 }], sheet: { paper: 'A4' } })

  it('are read under the API scope names and exported under them', () => {
    for (const [old, now] of Object.entries(OLD)) {
      const tpl = normalizeTemplate(v1File(old))
      expect(tpl.scope).toBe(now)
      expect(toSchemaV2(tpl).scope).toBe(now)
    }
  })

  it('are imported as files, whatever their scope, and saved into My templates as user templates', async () => {
    const { library, store } = await freshDemo()
    await library.loadLibrary()
    const tpl = await library.readTemplateFile(new File([JSON.stringify(v1File('region'))], 'old.json', { type: 'application/json' }))
    expect(tpl.scope).toBe('file')
    expect(tpl.elements[0].text).toBe('A')
    const entry = await library.saveFileToMine(tpl)
    expect(entry.scope).toBe('user')
    store.importTemplate(v1File('national'))
    expect(store.state.template.scope).toBe('file')
    expect(toSchemaV2(store.state.template).scope).toBe('user')
  })
})
