// Draft of the editor kept in the local storage, in plugin mode: owner, link to the library, revision sent.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { normalizeTemplate } from '../src/lib/template.js'

const BOOT = {
  apiBase: '/api',
  csrfToken: 'x',
  user: { id: 5, groups: [] },
  rights: { print: true, editTemplates: true, manageShared: true, configure: false },
  schema: { state: 'ok' },
  engine: { state: 'ok' },
  context: {},
}
const DRAFT = { schemaVersion: 2, id: 's12', scope: 'global', name: 'My draft', label: { width: 70, height: 37 }, elements: [] }
const record = (revision) => ({
  id: 12,
  revision,
  scope: 'global',
  name: 'Shared',
  editable: true,
  table: 'ca_objects',
  updatedOn: '2026-12-01T10:00:00Z',
  template: { schemaVersion: 2, name: 'Shared', label: { width: 70, height: 37 }, elements: [] },
})

let serverRevision
let saves
const reply = (body, status = 200) => ({ status, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })

// Plugin API: Templates lists template 12 at its current revision; TemplateSave applies the optimistic lock
function fakeApi(url, init) {
  const action = String(url).split('?')[0].split('/').pop()
  if (action === 'Templates') return reply({ ok: true, data: [record(serverRevision)], meta: { total: 1 } })
  if (action === 'TemplateSave') {
    const body = JSON.parse(init.body)
    saves.push(body)
    // new template (save as): id 13, first revision
    if (body.id == null) return reply({ ok: true, data: { ...record(1), id: 13, name: body.template.name, template: body.template } })
    if (body.revision !== serverRevision) return reply({ ok: false, error: { code: 'CONFLICT', message: 'Changed.' } }, 409)
    serverRevision++
    return reply({ ok: true, data: { ...record(serverRevision), name: body.template.name, template: body.template } })
  }
  if (action === 'TemplateDelete') return reply({ ok: true, data: { id: 12 } })
  return reply({ ok: true, data: { fields: [], records: [] } })
}

async function startWith(draft, origin) {
  localStorage.clear()
  if (draft) localStorage.setItem('labelstudio.template.v1', JSON.stringify(draft))
  if (origin) localStorage.setItem('labelstudio.template.origin.v1', JSON.stringify(origin))
  window.LABELSTUDIO_BOOT = structuredClone(BOOT)
  vi.resetModules()
  const store = await import('../src/store.js')
  store.initStore()
  return store
}

beforeEach(() => {
  serverRevision = 8
  saves = []
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url, init) => fakeApi(url, init)),
  )
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

describe('editor draft in plugin mode', () => {
  it('sends the revision the draft started from, even when the server has a newer one', async () => {
    const store = await startWith(DRAFT, { user: 5, instance: '/api', id: 's12', serverId: 12, revision: 7 })
    await store.initLibrary()
    expect(store.state.template.name).toBe('My draft')
    expect(store.canSaveInPlace.value).toBe(true)
    await expect(store.saveCurrent()).rejects.toMatchObject({ code: 'CONFLICT' })
    expect(saves).toHaveLength(1)
    expect(saves[0].revision).toBe(7)
  })

  it('keeps the revision of the opening when the library is reloaded during the session', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.openTemplate(store.library.items[0].template)
    serverRevision = 10 // changed by someone else, then the library is read again
    await store.initLibrary()
    await expect(store.saveCurrent()).rejects.toMatchObject({ code: 'CONFLICT' })
    expect(saves[0].revision).toBe(8)
  })

  it('takes the new revision after a successful save', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.openTemplate(store.library.items[0].template)
    store.state.template.label.width = 50
    expect(await store.saveCurrent()).toBe(true)
    store.state.template.label.width = 60
    expect(await store.saveCurrent()).toBe(true)
    expect(saves.map((s) => s.revision)).toEqual([8, 9])
  })

  it('reopens clean a draft written by 1.0.0-rc.18 (scope national), and saves it in place under the API scope', async () => {
    // the shared template 12 as the editor held it after opening it, under the old scope name
    const old = { ...normalizeTemplate({ ...record(8).template, scope: 'global' }), id: 's12', name: 'Shared', scope: 'national' }
    const store = await startWith(old, { user: 5, instance: '/api', id: 's12', serverId: 12, revision: 8 })
    await store.initLibrary()
    expect(store.state.template.scope).toBe('global')
    expect(store.dirty.value).toBe(false)
    expect(store.canSaveInPlace.value).toBe(true)
    store.state.template.label.width = 50
    store.checkpoint()
    expect(JSON.parse(localStorage.getItem('labelstudio.template.v1')).scope).toBe('global')
    expect(await store.saveCurrent()).toBe(true)
    expect(saves[0]).toMatchObject({ id: 12, revision: 8, scope: 'global', template: { scope: 'global' } })
  })

  it('does not show the draft of another user', async () => {
    const store = await startWith(DRAFT, { user: 6, instance: '/api', id: 's12', serverId: 12, revision: 8 })
    expect(store.state.template.name).not.toBe('My draft')
    expect(store.state.template.id).toBeNull()
  })

  it('does not show the draft of another instance', async () => {
    const store = await startWith(DRAFT, { user: 5, instance: '/other/api', id: 's12', serverId: 12, revision: 8 })
    expect(store.state.template.name).not.toBe('My draft')
    expect(store.state.template.id).toBeNull()
  })

  it('detaches a draft written without origin, and sends nothing', async () => {
    const store = await startWith(DRAFT, null)
    await store.initLibrary()
    expect(store.state.template.name).toBe('My draft')
    expect(store.state.template.id).toBeNull()
    expect(store.canSaveInPlace.value).toBe(false)
    expect(await store.saveCurrent()).toBe(false)
    expect(saves).toHaveLength(0)
  })

  it('imports a file as a new template, whatever id and scope it carries', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.importTemplate({ ...DRAFT, name: 'From a file' })
    expect(store.state.template.id).toBeNull()
    expect(store.state.template.scope).toBe('file')
    expect(store.canSaveInPlace.value).toBe(false)
  })

  it('writes the owner next to the draft', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.openTemplate(store.library.items[0].template)
    const origin = JSON.parse(localStorage.getItem('labelstudio.template.origin.v1'))
    expect(origin).toEqual({ user: 5, instance: '/api', id: 's12', serverId: 12, revision: 8 })
  })

  it('keeps the open template in step when it is renamed from the library window', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.openTemplate(store.library.items[0].template)
    await store.renameInLibrary('s12', 'Renamed')
    expect(saves[0].revision).toBe(8)
    expect(store.state.template.name).toBe('Renamed')
    expect(store.dirty.value).toBe(false)
    store.state.template.label.width = 50
    expect(await store.saveCurrent()).toBe(true)
    expect(saves[1].revision).toBe(9)
  })

  it('leaves the origin of an editor behind the library when the entry is renamed', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.openTemplate(store.library.items[0].template)
    serverRevision = 10
    await store.initLibrary()
    await store.renameInLibrary('s12', 'Renamed')
    expect(saves[0].revision).toBe(10)
    // the editor still holds revision 8: never a newer revision than the one its content was read from
    await expect(store.saveCurrent()).rejects.toMatchObject({ code: 'CONFLICT' })
    expect(saves[1].revision).toBe(8)
  })

  it('detaches the open template when its entry is deleted from the library', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.openTemplate(store.library.items[0].template)
    await store.removeInLibrary('s12')
    expect(store.state.template.id).toBeNull()
    expect(store.canSaveInPlace.value).toBe(false)
    expect(JSON.parse(localStorage.getItem('labelstudio.template.origin.v1')).id).toBeNull()
  })

  it('starts a new undo history when a template is opened and after “save as”', async () => {
    const store = await startWith(null, null)
    await store.initLibrary()
    store.state.template.label.width = 33
    store.checkpoint()
    expect(store.history.canUndo).toBe(true)
    store.openTemplate(store.library.items[0].template)
    expect(store.history.canUndo).toBe(false)
    store.state.template.label.width = 44
    store.checkpoint()
    await store.saveAs('Copy', 'user')
    expect(store.history.canUndo).toBe(false)
    store.undo()
    expect(store.state.template.id).toBe('s13')
    expect(store.canSaveInPlace.value).toBe(true)
  })
})
