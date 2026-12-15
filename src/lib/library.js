// Template library with three origins: shared (global / group scopes), the user's own (user scope), file.
// Two adapters: the plugin API (Templates, Template, TemplateSave, TemplateDelete, TemplateDuplicate;
// CONTRAT.md § c and e) when the host page provides LABELSTUDIO_BOOT, otherwise the local storage of the
// demo. The interface uses the scopes of the API (global, group, user) plus 'file' (lib/template.js); its tabs are
// Shared (global and group scopes), My templates (user scope), Load a file.
import { reactive, computed } from 'vue'
import { normalizeTemplate, uid, toSchemaV2, apiScope, readScope } from './template.js'
import { demoLibrarySeed, migrateDemoTemplate } from '../data/examples.js'
import { api, apiMode, boot } from './api.js'
import { t } from './i18n.js'
import { firstFreeName } from './text.js'
import { readItem, writeItem } from './storage.js'
import { demoSession, DEMO_GROUP, DEMO_WORDING } from '../data/demo.js'

const LS_LIB = 'labelstudio.library.v1'

// Group spaces of the user, derived from the start-up state (lib/api.js), which the installation screen
// refreshes. A user may belong to several groups: the group is then chosen when saving.
const myGroups = computed(() => (apiMode ? ((boot.user && boot.user.groups) || []).filter((g) => g.member !== false) : []))
// The user's only group (plugin) or the group of the demo; null without a group or with several
const myGroup = computed(() => (apiMode ? (myGroups.value.length === 1 ? myGroups.value[0] : null) : DEMO_GROUP))

// Vocabulary of the two shared scopes. Plugin: “My group” and “Whole database”, which
// conf/labelstudio.conf can replace (scope_group_*, scope_global_*, passed by the host page in
// LABELSTUDIO_BOOT.scopeLabels). Demo: vocabulary of data/demo.js.
const WORDING_GENERIC = {
  group: t('My group'), groupBadge: t('Group'), groupHint: t('all members of the group'),
  all: t('Whole database'), allBadge: t('Whole database'), allHint: t('All users'),
}
function configuredWording() {
  const out = {}
  const given = (boot && boot.scopeLabels) || {}
  for (const k of Object.keys(WORDING_GENERIC)) {
    if (typeof given[k] === 'string' && given[k].trim()) out[k] = given[k].trim().slice(0, 80)
  }
  return out
}
// Without the plugin API and without demo vocabulary (plugin build opened without LABELSTUDIO_BOOT): generic wording
const wording = computed(() => (apiMode ? { ...WORDING_GENERIC, ...configuredWording() } : DEMO_WORDING || WORDING_GENERIC))

export const spaces = reactive({
  /** Groups of the user for the templates shared by group. */
  myGroups,
  /** False when the user is a member of no group (or the database has none): the group space is then hidden. */
  hasGroup: computed(() => !apiMode || myGroups.value.length > 0),
  /** Code of the user's group, empty without a single group. */
  groupCode: computed(() => myGroup.value?.code || ''),
  /** Vocabulary of the shared scopes: group, groupBadge, groupHint, all, allBadge, allHint. */
  wording,
  /** Title of the group section: “My group · <name>”, or the label alone without a single group (with several, the group name is shown on each template). */
  groupTitle: computed(() => (myGroup.value?.name ? `${wording.value.group} · ${myGroup.value.name}` : wording.value.group)),
  /** Detail under the group destination: “<name> (<code>) — all members of the group”. */
  groupDetail: computed(() => {
    const w = wording.value
    const g = myGroup.value
    return g?.name
      ? `${g.name}${g.code ? ` (${g.code})` : ''} — ${w.groupHint}`
      : w.groupHint.charAt(0).toUpperCase() + w.groupHint.slice(1)
  }),
  /** The two shared scopes, in lower case, for help sentences. */
  sharedNames: computed(() => {
    const w = wording.value
    return myGroups.value.length > 0 || !apiMode ? `${w.groupBadge.toLowerCase()}, ${w.allBadge.toLowerCase()}` : w.allBadge.toLowerCase()
  }),
})

export const SCOPES = reactive({
  global: computed(() => ({ label: wording.value.all, badge: wording.value.allBadge, icon: 'globe', shared: true })),
  group: computed(() => ({ label: wording.value.group, badge: wording.value.groupBadge, icon: 'pin', shared: true })),
  user: { label: t('My templates'), badge: t('Personal'), icon: 'user', shared: false },
  file: { label: t('File'), badge: t('File'), icon: 'file', shared: false },
})

// Adapter contract: list() -> entries | null (never initialised), writeAll(entries)
export const localStorageAdapter = {
  async list() {
    try {
      const raw = readItem(LS_LIB)
      return raw === null ? null : JSON.parse(raw)
    } catch {
      return []
    }
  },
  async writeAll(entries) {
    if (!writeItem(LS_LIB, JSON.stringify(entries))) throw new Error(t('The templates could not be saved in this browser (storage full or unavailable).'))
  },
}

const adapter = localStorageAdapter

export const library = reactive({ ready: false, items: /** @type {import('../types.js').Entry[]} */ ([]) })

const rights = () => (apiMode ? boot.rights || {} : { editTemplates: true, manageShared: demoSession.admin })
export const canWrite = (scope) => (scope === 'user' ? !!rights().editTemplates
  : scope === 'group' ? !!rights().manageShared && spaces.hasGroup
  : scope === 'global' ? !!rights().manageShared : false)

// Library entry built from a TemplateRecord of the API
function entryFromRecord(rec) {
  const id = 's' + rec.id
  const scope = apiScope(rec.scope)
  const raw = rec.template || { schemaVersion: 2, name: rec.name, label: { width: 70, height: 37 }, elements: [] }
  const tpl = normalizeTemplate({ ...raw, scope })
  Object.assign(tpl, { id, scope, name: rec.name })
  return { id, serverId: rec.id, revision: rec.revision, editable: !!rec.editable, name: rec.name, scope,
    group: rec.group || null, types: rec.types || [], table: rec.table, updatedAt: Date.parse(rec.updatedOn) || Date.now(), template: tpl }
}

function replaceEntry(entry, oldId = entry.id) {
  const i = library.items.findIndex((e) => e.id === oldId)
  if (i >= 0) library.items.splice(i, 1, entry)
  else library.items.push(entry)
}

// Table of the last reading of the library (plugin)
let loadedTable = null

/** Reloads the library from the API (table of the current selection, if known). */
async function loadFromApi(table) {
  loadedTable = table
  const items = []
  let offset = 0
  for (;;) {
    const { data, meta } = await api.get('Templates', { table: table || null, withJson: 1, offset, limit: 200 })
    for (const rec of data) {
      try { items.push(entryFromRecord(rec)) } catch { /* unreadable template: skipped */ }
    }
    offset += data.length
    if (!data.length || !meta || meta.total == null || offset >= meta.total) break
  }
  library.items = items
  library.ready = true
  return items
}

/**
 * Change of the library on the server (plugin). When it got no answer in time, it may have been carried out all
 * the same (ApiError details.maybeDone): the library is read again before the error is reported, so that what
 * the user sees, and tries again, is the state of the server (a template saved twice, a revision gone by).
 */
async function change(action, body) {
  try {
    return await api.post(action, body)
  } catch (e) {
    if (e?.details?.maybeDone) {
      try {
        await loadFromApi(loadedTable)
      } catch {
        // the error reported is that of the change
      }
    }
    throw e
  }
}

function entryOf(tpl, scope) {
  const copy = JSON.parse(JSON.stringify({ ...tpl, scope }))
  return { id: tpl.id, name: tpl.name, scope, updatedAt: Date.now(), template: copy }
}

/**
 * Demo library entry as stored up to 1.0.0-rc.18 (scopes national, region, personal) brought to the scopes of the
 * API, on the entry and on its template; null when the entry is not a usable object. An entry without a known
 * scope is a user template, as before.
 */
export function upgradeEntry(e) {
  if (!e || typeof e !== 'object') return null
  const scope = readScope(e.scope) || 'user'
  const template = e.template && typeof e.template === 'object' ? { ...e.template, scope } : e.template
  return { ...e, scope, template }
}

export async function loadLibrary(table = null) {
  if (apiMode) return loadFromApi(table)
  let items = await adapter.list()
  // read with the current scope names (old names converted); written back only on the next change
  if (Array.isArray(items)) items = items.map(upgradeEntry).filter(Boolean)
  if (items === null) {
    // first use: example templates of the demo (data/examples.js)
    items = demoLibrarySeed().map(({ template, scope }) => {
      template.id = 'm' + uid()
      return entryOf(template, scope)
    })
    await adapter.writeAll(items)
  }
  // example templates replaced since they were seeded
  let migrated = false
  items = items.map((e) => {
    const tpl = migrateDemoTemplate(e)
    if (!tpl) return e
    migrated = true
    return entryOf(tpl, e.scope)
  })
  if (migrated) await adapter.writeAll(items)
  library.items = items
    .map((e) => {
      try {
        return { ...e, template: normalizeTemplate({ ...e.template, id: e.id, name: e.name, scope: e.scope }) }
      } catch { return null }
    })
    .filter(Boolean)
  library.ready = true
  return library.items
}

// Local storage is the demo's library only: with the plugin, the server holds the templates
const persist = () => (apiMode ? Promise.resolve() : adapter.writeAll(library.items))

export const getEntry = (id) => library.items.find((e) => e.id === id) || null
export const byScope = (scope) => library.items.filter((e) => e.scope === scope)

// Saves a template in the given scope; a new id is assigned when the template has
// none or moves to another scope. Returns the stored entry. baseRevision (plugin, update in place):
// revision the editor started from, sent so that the server refuses (CONFLICT) a template changed since.
export async function saveToLibrary(tpl, scope, groupId = null, baseRevision = null) {
  if (!canWrite(scope)) throw new Error(t('Saving is not allowed in this space'))
  if (apiMode) {
    const cur = tpl.id ? getEntry(tpl.id) : null
    const same = cur && cur.scope === scope
    const body = { id: same ? cur.serverId : null, scope: apiScope(scope), template: toSchemaV2({ ...tpl, scope }) }
    if (same) body.revision = baseRevision ?? cur.revision
    // group: the chosen one, otherwise that of the already saved template, otherwise the user's only group
    if (scope === 'group') body.groupId = groupId ?? (same ? cur.group?.id : null) ?? spaces.myGroups[0]?.id ?? null
    const { data } = await change('TemplateSave', body)
    const entry = entryFromRecord(data)
    replaceEntry(entry, same ? cur.id : entry.id)
    tpl.id = entry.id
    tpl.scope = scope
    return entry
  }
  if (!tpl.id || tpl.scope !== scope || !getEntry(tpl.id)) tpl.id = 'm' + uid()
  tpl.scope = scope
  const entry = entryOf(tpl, scope)
  const i = library.items.findIndex((e) => e.id === tpl.id)
  if (i >= 0) library.items.splice(i, 1, entry)
  else library.items.push(entry)
  await persist()
  return entry
}

// baseRevision: see saveToLibrary (the open template renamed from the editor)
export async function renameEntry(id, name, baseRevision = null) {
  const e = getEntry(id)
  if (!e || !canWrite(e.scope)) return
  if (apiMode) {
    const { data } = await change('TemplateSave', { id: e.serverId, revision: baseRevision ?? e.revision, scope: apiScope(e.scope),
      groupId: e.group?.id ?? null, template: toSchemaV2({ ...e.template, name }) })
    replaceEntry(entryFromRecord(data), id)
    return
  }
  e.name = name
  e.template.name = name
  e.updatedAt = Date.now()
  await persist()
}

export async function duplicateEntry(id) {
  const e = getEntry(id)
  if (!e) return null
  if (apiMode) {
    const { data } = await change('TemplateDuplicate', { id: e.serverId, name: uniqueName(t('{name} (copy)', { name: e.name })) })
    const entry = entryFromRecord(data)
    replaceEntry(entry)
    return entry
  }
  const copy = JSON.parse(JSON.stringify(e.template))
  copy.id = null
  copy.name = uniqueName(t('{name} (copy)', { name: e.name }))
  return saveToLibrary(copy, 'user')
}

export async function removeFromLibrary(id) {
  const e = getEntry(id)
  if (!e || !canWrite(e.scope)) return
  if (apiMode) await change('TemplateDelete', { id: e.serverId, revision: e.revision })
  library.items = library.items.filter((x) => x.id !== id)
  await persist()
}

/** Name not used by any template of the library: “name”, otherwise “name (2)”, “name (3)”… */
export function uniqueName(base) {
  return firstFreeName(base, new Set(library.items.map((e) => e.name)))
}

/** Saves a copy of a template read from a file into My templates, under a free name. Returns the entry. */
export function saveFileToMine(fileTpl) {
  const copy = JSON.parse(JSON.stringify(fileTpl))
  copy.id = null
  copy.name = uniqueName(copy.name)
  return saveToLibrary(copy, 'user')
}

// Parses and validates a template file; throws an Error with a user-facing message
export async function readTemplateFile(file) {
  if (!file) throw new Error(t('No file.'))
  if (!/\.json$/i.test(file.name) && file.type !== 'application/json') {
    throw new Error(t('“{file}” is not a JSON file. Choose a template exported from the editor (.json).', { file: file.name }))
  }
  if (file.size > 5 * 1024 * 1024) throw new Error(t('File too large (5 MB maximum).'))
  let raw
  try {
    raw = JSON.parse(await file.text())
  } catch {
    throw new Error(t('“{file}” cannot be read: its content is not valid JSON.', { file: file.name }))
  }
  const ok = raw && typeof raw === 'object' && raw.label && typeof raw.label.width === 'number'
    && typeof raw.label.height === 'number' && Array.isArray(raw.elements)
  if (!ok) throw new Error(t('“{file}” is not a label template: label format or list of elements missing.', { file: file.name }))
  const tpl = normalizeTemplate(raw)
  tpl.id = null
  tpl.scope = 'file'
  return tpl
}
