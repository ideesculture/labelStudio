// Template library, held by the plugin API or, in the demo, by the local storage.
// Tabs: Shared (global and group scopes), My templates (user scope), Load a file.
import { reactive, computed } from 'vue'
import { normalizeTemplate, uid, toSchemaV2, apiScope, readScope } from './template.js'
import { demoLibrarySeed, migrateDemoTemplate } from '../data/examples.js'
import { api, apiMode, boot } from './api.js'
import { t } from './i18n.js'
import { firstFreeName } from './text.js'
import { readItem, writeItem } from './storage.js'
import { demoSession, DEMO_GROUP, DEMO_WORDING } from '../data/demo.js'

const LS_LIB = 'labelstudio.library.v1'

// From the start-up state, which the installation screen refreshes
const myGroups = computed(() => (apiMode ? ((boot.user && boot.user.groups) || []).filter((g) => g.member !== false) : []))
// null without a group or with several
const myGroup = computed(() => (apiMode ? (myGroups.value.length === 1 ? myGroups.value[0] : null) : DEMO_GROUP))

// The plugin wording can be replaced in conf/labelstudio.conf (scope_group_*, scope_global_*)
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
// Generic wording when the plugin build is opened without LABELSTUDIO_BOOT
const wording = computed(() => (apiMode ? { ...WORDING_GENERIC, ...configuredWording() } : DEMO_WORDING || WORDING_GENERIC))

export const spaces = reactive({
  myGroups,
  /** False when the user has no group: the group space is hidden */
  hasGroup: computed(() => !apiMode || myGroups.value.length > 0),
  /** Empty without a group or with several */
  groupCode: computed(() => myGroup.value?.code || ''),
  wording,
  /** “My group · <name>”; with several groups, the name is shown on each template */
  groupTitle: computed(() => (myGroup.value?.name ? `${wording.value.group} · ${myGroup.value.name}` : wording.value.group)),
  groupDetail: computed(() => {
    const w = wording.value
    const g = myGroup.value
    return g?.name
      ? `${g.name}${g.code ? ` (${g.code})` : ''} — ${w.groupHint}`
      : w.groupHint.charAt(0).toUpperCase() + w.groupHint.slice(1)
  }),
  /** In lower case, for help sentences */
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

// Adapter: list() -> entries, or null when never initialised; writeAll(entries)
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

// From a TemplateRecord of the API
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

// Table of the last reading
let loadedTable = null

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
 * A change without an answer in time may have been carried out (details.maybeDone): the library is read again
 * before the error is reported, so that a retry starts from the state of the server.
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

/** Converts a demo entry stored up to 1.0.0-rc.18 (scopes national, region, personal); null when unusable. */
export function upgradeEntry(e) {
  if (!e || typeof e !== 'object') return null
  const scope = readScope(e.scope) || 'user'
  const template = e.template && typeof e.template === 'object' ? { ...e.template, scope } : e.template
  return { ...e, scope, template }
}

export async function loadLibrary(table = null) {
  if (apiMode) return loadFromApi(table)
  let items = await adapter.list()
  // old scope names converted, written back on the next change only
  if (Array.isArray(items)) items = items.map(upgradeEntry).filter(Boolean)
  if (items === null) {
    // first use: example templates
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

// With the plugin, the server holds the templates
const persist = () => (apiMode ? Promise.resolve() : adapter.writeAll(library.items))

export const getEntry = (id) => library.items.find((e) => e.id === id) || null
export const byScope = (scope) => library.items.filter((e) => e.scope === scope)

// New id when the template has none or moves to another scope.
// baseRevision: the server refuses (CONFLICT) a template changed since that revision
export async function saveToLibrary(tpl, scope, groupId = null, baseRevision = null) {
  if (!canWrite(scope)) throw new Error(t('Saving is not allowed in this space'))
  if (apiMode) {
    const cur = tpl.id ? getEntry(tpl.id) : null
    const same = cur && cur.scope === scope
    const body = { id: same ? cur.serverId : null, scope: apiScope(scope), template: toSchemaV2({ ...tpl, scope }) }
    if (same) body.revision = baseRevision ?? cur.revision
    // the chosen group, else that of the saved template, else the user's first group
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

// baseRevision: see saveToLibrary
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

/** “name”, else “name (2)”, “name (3)”… */
export function uniqueName(base) {
  return firstFreeName(base, new Set(library.items.map((e) => e.name)))
}

/** Saved under a free name. */
export function saveFileToMine(fileTpl) {
  const copy = JSON.parse(JSON.stringify(fileTpl))
  copy.id = null
  copy.name = uniqueName(copy.name)
  return saveToLibrary(copy, 'user')
}

// Throws an Error with a message for the user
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
