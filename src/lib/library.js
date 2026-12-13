// Template library with three origins: shared (national / region), personal, file.
// Two adapters: the plugin API (Templates, Template, TemplateSave, TemplateDelete, TemplateDuplicate;
// CONTRAT.md § c and e) when the host page provides LABELSTUDIO_BOOT, otherwise the local storage of the
// demo. The interface tabs keep their names: Shared (global and group scopes),
// My templates (user scope), Load a file.
import { reactive, watch } from 'vue'
import { normalizeTemplate, uid, toSchemaV2, scopeToV2, scopeFromV2 } from './template.js'
import { exampleTemplates, shelfTemplate } from '../data/examples.js'
import { api, apiMode, boot } from './api.js'
import { t } from './i18n.js'
import { firstFreeName } from './text.js'

const LS_LIB = 'labelstudio.library.v1'
const LS_ADMIN = 'labelstudio.admin.v1'

// User's group for templates shared by group (demo: Méditerranée region)
// A user may belong to several groups: the group is then chosen when saving
export const MY_GROUPS = apiMode ? ((boot.user && boot.user.groups) || []).filter((g) => g.member !== false) : []
const myGroup = MY_GROUPS.length === 1 ? MY_GROUPS[0] : null
/** False when the user is a member of no group (or the database has none): the group space is then hidden. */
export const HAS_GROUP = !apiMode || MY_GROUPS.length > 0
export const REGION = apiMode ? (myGroup ? myGroup.name : t('My group')) : 'Méditerranée'
export const REGION_CODE = apiMode ? (myGroup ? myGroup.code : '') : 'MED'

// Vocabulary of the two shared scopes. Plugin: “My group” and “Whole database”, which
// conf/labelstudio.conf can replace (scope_group_*, scope_global_*, passed by the host page in
// LABELSTUDIO_BOOT.scopeLabels). Demo: Inrap vocabulary (région, national), left in French.
const WORDING_GENERIC = {
  group: t('My group'), groupBadge: t('Group'), groupHint: t('all members of the group'),
  all: t('Whole database'), allBadge: t('Whole database'), allHint: t('All users'),
}
const WORDING_DEMO = {
  group: 'Ma région', groupBadge: 'Région', groupHint: 'tous les agents de la région',
  all: 'National', allBadge: 'National', allHint: 'Toutes les régions',
}
function configuredWording() {
  const out = {}
  const given = (boot && boot.scopeLabels) || {}
  for (const k of Object.keys(WORDING_GENERIC)) {
    if (typeof given[k] === 'string' && given[k].trim()) out[k] = given[k].trim().slice(0, 80)
  }
  return out
}
export const WORDING = apiMode ? { ...WORDING_GENERIC, ...configuredWording() } : WORDING_DEMO
// Name of the user's group, empty when the user belongs to no group
// (or to several: the group name is then shown on each template)
const GROUP_NAME = apiMode ? (myGroup ? myGroup.name : '') : REGION
/** Title of the group section: “My group · <name>”, or the label alone without a group. */
export const GROUP_TITLE = GROUP_NAME ? `${WORDING.group} · ${GROUP_NAME}` : WORDING.group
/** Detail under the group destination: “<name> (<code>) — all members of the group”. */
export const GROUP_DETAIL = GROUP_NAME
  ? `${GROUP_NAME}${REGION_CODE ? ` (${REGION_CODE})` : ''} — ${WORDING.groupHint}`
  : WORDING.groupHint.charAt(0).toUpperCase() + WORDING.groupHint.slice(1)
/** The two shared scopes, in lower case, for help sentences. */
export const SHARED_NAMES = HAS_GROUP ? `${WORDING.groupBadge.toLowerCase()}, ${WORDING.allBadge.toLowerCase()}` : WORDING.allBadge.toLowerCase()

export const SCOPES = {
  national: { label: WORDING.all, badge: WORDING.allBadge, icon: 'globe', shared: true },
  region: { label: WORDING.group, badge: WORDING.groupBadge, icon: 'pin', shared: true },
  personal: { label: t('My templates'), badge: t('Personal'), icon: 'user', shared: false },
  file: { label: t('File'), badge: t('File'), icon: 'file', shared: false },
}

// Adapter contract: list() -> entries | null (never initialised), writeAll(entries)
export const localStorageAdapter = {
  async list() {
    try {
      const raw = localStorage.getItem(LS_LIB)
      return raw === null ? null : JSON.parse(raw)
    } catch {
      return []
    }
  },
  async writeAll(entries) {
    localStorage.setItem(LS_LIB, JSON.stringify(entries))
  },
}

const adapter = localStorageAdapter

export const library = reactive({ ready: false, items: /** @type {import('../types.js').Entry[]} */ ([]) })

// Demo switch: "I am an administrator" (may save shared templates)
export const session = reactive({ admin: localStorage.getItem(LS_ADMIN) === '1' })
watch(() => session.admin, (v) => localStorage.setItem(LS_ADMIN, v ? '1' : '0'))

const rights = () => (apiMode ? boot.rights || {} : { editTemplates: true, manageShared: session.admin })
export const canWrite = (scope) => (scope === 'personal' ? !!rights().editTemplates
  : scope === 'region' ? !!rights().manageShared && HAS_GROUP
  : scope === 'national' ? !!rights().manageShared : false)
/** Right to open the editor (D1): edit one's own templates or manage shared templates. */
export const canEdit = () => !!(rights().editTemplates || rights().manageShared)

// Library entry built from a TemplateRecord of the API
function entryFromRecord(rec) {
  const id = 's' + rec.id
  const scope = scopeFromV2(rec.scope)
  const raw = rec.template || { schemaVersion: 2, name: rec.name, label: { width: 70, height: 37 }, elements: [] }
  const tpl = normalizeTemplate({ ...raw, scope: rec.scope })
  Object.assign(tpl, { id, scope, name: rec.name })
  return { id, serverId: rec.id, revision: rec.revision, editable: !!rec.editable, name: rec.name, scope,
    group: rec.group || null, types: rec.types || [], table: rec.table, updatedAt: Date.parse(rec.updatedOn) || Date.now(), template: tpl }
}

function replaceEntry(entry, oldId = entry.id) {
  const i = library.items.findIndex((e) => e.id === oldId)
  if (i >= 0) library.items.splice(i, 1, entry)
  else library.items.push(entry)
}

/** Reloads the library from the API (table of the current selection, if known). */
async function loadFromApi(table) {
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

function entryOf(tpl, scope) {
  const copy = JSON.parse(JSON.stringify({ ...tpl, scope }))
  return { id: tpl.id, name: tpl.name, scope, updatedAt: Date.now(), template: copy }
}

const SEED_SCOPES = ['national', 'national', 'region', 'region']

export async function loadLibrary(table = null) {
  if (apiMode) return loadFromApi(table)
  let items = await adapter.list()
  if (items === null) {
    const ex = exampleTemplates()
    items = ex.map((x, i) => { x.id = 'm' + uid(); return entryOf(x, SEED_SCOPES[i] || 'national') })
    // one personal example, adapted from the national container label
    const mine = JSON.parse(JSON.stringify(ex[0]))
    mine.id = 'm' + uid()
    mine.name = 'Contenant 70 × 37 — sans QR code'
    mine.elements = mine.elements.filter((e) => e.type !== 'qr')
    const nom = mine.elements.find((e) => e.source === 'op_nom')
    if (nom) nom.w = 66
    items.push(entryOf(mine, 'personal'))
    await adapter.writeAll(items)
  }
  // 09/12/2026: « Emplacement de tablette » becomes « Emplacement de palette » (MED vocabulary, demo data)
  let migrated = false
  items = items.map((e) => {
    if (!String(e.name || '').startsWith('MED · Emplacement de tablette')) return e
    migrated = true
    const shelf = shelfTemplate(); shelf.id = e.id
    return { ...entryOf(shelf, e.scope), updatedAt: Date.now() }
  })
  if (migrated) await adapter.writeAll(items)
  library.items = items
    .map((e) => {
      try {
        const scope = e.scope || 'personal'
        return { ...e, scope, template: normalizeTemplate({ ...e.template, id: e.id, name: e.name, scope }) }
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
    const body = { id: same ? cur.serverId : null, scope: scopeToV2(scope), template: toSchemaV2({ ...tpl, scope }) }
    if (same) body.revision = baseRevision ?? cur.revision
    // group: the chosen one, otherwise that of the already saved template, otherwise the user's only group
    if (scope === 'region') body.groupId = groupId ?? (same ? cur.group?.id : null) ?? MY_GROUPS[0]?.id ?? null
    const { data } = await api.post('TemplateSave', body)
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
    const { data } = await api.post('TemplateSave', { id: e.serverId, revision: baseRevision ?? e.revision, scope: scopeToV2(e.scope),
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
    const { data } = await api.post('TemplateDuplicate', { id: e.serverId, name: uniqueName(t('{name} (copy)', { name: e.name })) })
    const entry = entryFromRecord(data)
    replaceEntry(entry)
    return entry
  }
  const copy = JSON.parse(JSON.stringify(e.template))
  copy.id = null
  copy.name = uniqueName(t('{name} (copy)', { name: e.name }))
  return saveToLibrary(copy, 'personal')
}

export async function removeFromLibrary(id) {
  const e = getEntry(id)
  if (!e || !canWrite(e.scope)) return
  if (apiMode) await api.post('TemplateDelete', { id: e.serverId, revision: e.revision })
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
  return saveToLibrary(copy, 'personal')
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
