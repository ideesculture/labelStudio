// Template library with three origins: shared (national / region), personal, file.
// Deux adaptateurs : l'API du plugin (Templates, Template, TemplateSave, TemplateDelete, TemplateDuplicate ;
// CONTRAT.md § c et e) quand la page hôte fournit LABELSTUDIO_BOOT, sinon le stockage local de la
// démonstration. Les onglets de l'interface gardent leurs noms : Partagés (portées global et group),
// Mes modèles (portée user), Charger un fichier.
import { reactive, watch } from 'vue'
import { normalizeTemplate, uid, toSchemaV2, scopeToV2, scopeFromV2 } from './template.js'
import { exampleTemplates, shelfTemplate } from '../data/examples.js'
import { api, apiMode, boot } from './api.js'

const LS_LIB = 'labelstudio.library.v1'
const LS_ADMIN = 'labelstudio.admin.v1'

// Groupe de l'utilisateur pour les modèles partagés par groupe (démonstration : région Méditerranée)
// Un utilisateur peut appartenir à plusieurs groupes : il choisit alors le groupe à l'enregistrement
export const MY_GROUPS = apiMode ? ((boot.user && boot.user.groups) || []).filter((g) => g.member !== false) : []
const myGroup = MY_GROUPS.length === 1 ? MY_GROUPS[0] : null
/** Faux quand l'utilisateur n'est membre d'aucun groupe (ou que la base n'en a pas) : l'espace du groupe est alors masqué. */
export const HAS_GROUP = !apiMode || MY_GROUPS.length > 0
export const REGION = apiMode ? (myGroup ? myGroup.name : 'Mon groupe') : 'Méditerranée'
export const REGION_CODE = apiMode ? (myGroup ? myGroup.code : '') : 'MED'

// Vocabulaire des deux portées partagées. Plugin : « Mon groupe » et « Toute la base », que
// conf/labelstudio.conf peut remplacer (scope_group_*, scope_global_*, transmis par la page hôte dans
// LABELSTUDIO_BOOT.scopeLabels). Démonstration : vocabulaire de l'Inrap (région, national).
const WORDING_GENERIC = {
  group: 'Mon groupe', groupBadge: 'Groupe', groupHint: 'tous les membres du groupe',
  all: 'Toute la base', allBadge: 'Toute la base', allHint: 'Tous les utilisateurs',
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
// Nom du groupe de l'utilisateur, vide s'il n'appartient à aucun groupe
// (ou à plusieurs : le nom du groupe figure alors sur chaque modèle)
const GROUP_NAME = apiMode ? (myGroup ? myGroup.name : '') : REGION
/** Titre de la rubrique du groupe : « Mon groupe · <nom> », ou le libellé seul sans groupe. */
export const GROUP_TITLE = GROUP_NAME ? `${WORDING.group} · ${GROUP_NAME}` : WORDING.group
/** Précision sous la destination du groupe : « <nom> (<code>) — tous les membres du groupe ». */
export const GROUP_DETAIL = GROUP_NAME
  ? `${GROUP_NAME}${REGION_CODE ? ` (${REGION_CODE})` : ''} — ${WORDING.groupHint}`
  : WORDING.groupHint.charAt(0).toUpperCase() + WORDING.groupHint.slice(1)
/** Les deux portées partagées, en minuscules, pour les phrases d'aide. */
export const SHARED_NAMES = HAS_GROUP ? `${WORDING.groupBadge.toLowerCase()}, ${WORDING.allBadge.toLowerCase()}` : WORDING.allBadge.toLowerCase()

export const SCOPES = {
  national: { label: WORDING.all, badge: WORDING.allBadge, icon: 'globe', shared: true },
  region: { label: WORDING.group, badge: WORDING.groupBadge, icon: 'pin', shared: true },
  personal: { label: 'Mes modèles', badge: 'Personnel', icon: 'user', shared: false },
  file: { label: 'Fichier', badge: 'Fichier', icon: 'file', shared: false },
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

export const library = reactive({ ready: false, items: [] })

// Demo switch: "I am an administrator" (may save shared templates)
export const session = reactive({ admin: localStorage.getItem(LS_ADMIN) === '1' })
watch(() => session.admin, (v) => localStorage.setItem(LS_ADMIN, v ? '1' : '0'))

const rights = () => (apiMode ? boot.rights || {} : { editTemplates: true, manageShared: session.admin })
export const canWrite = (scope) => (scope === 'personal' ? !!rights().editTemplates
  : scope === 'region' ? !!rights().manageShared && HAS_GROUP
  : scope === 'national' ? !!rights().manageShared : false)
/** Droit d'ouvrir l'éditeur (D1) : modifier ses modèles ou gérer les modèles partagés. */
export const canEdit = () => !!(rights().editTemplates || rights().manageShared)

// Entrée de bibliothèque à partir d'un TemplateRecord de l'API
function entryFromRecord(rec) {
  const id = 's' + rec.id
  const scope = scopeFromV2(rec.scope)
  const raw = rec.template || { schemaVersion: 2, name: rec.name, label: { width: 70, height: 37 }, elements: [] }
  const t = normalizeTemplate({ ...raw, scope: rec.scope })
  Object.assign(t, { id, scope, name: rec.name })
  return { id, serverId: rec.id, revision: rec.revision, editable: !!rec.editable, name: rec.name, scope,
    group: rec.group || null, types: rec.types || [], table: rec.table, updatedAt: Date.parse(rec.updatedOn) || Date.now(), template: t }
}

function replaceEntry(entry, oldId = entry.id) {
  const i = library.items.findIndex((e) => e.id === oldId)
  if (i >= 0) library.items.splice(i, 1, entry)
  else library.items.push(entry)
}

/** Recharge la bibliothèque depuis l'API (table de la sélection en cours, si connue). */
async function loadFromApi(table) {
  const items = []
  let offset = 0
  for (;;) {
    const { data, meta } = await api.get('Templates', { table: table || null, withJson: 1, offset, limit: 200 })
    for (const rec of data) {
      try { items.push(entryFromRecord(rec)) } catch { /* modèle illisible : ignoré */ }
    }
    offset += data.length
    if (!data.length || !meta || meta.total == null || offset >= meta.total) break
  }
  library.items = items
  library.ready = true
  return items
}

function entryOf(tpl, scope) {
  const t = JSON.parse(JSON.stringify({ ...tpl, scope }))
  return { id: tpl.id, name: tpl.name, scope, updatedAt: Date.now(), template: t }
}

const SEED_SCOPES = ['national', 'national', 'region', 'region']

export async function loadLibrary(table = null) {
  if (apiMode) return loadFromApi(table)
  let items = await adapter.list()
  if (items === null) {
    const ex = exampleTemplates()
    items = ex.map((t, i) => { t.id = 'm' + uid(); return entryOf(t, SEED_SCOPES[i] || 'national') })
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
  // 09/12/2026 : « Emplacement de tablette » devient « Emplacement de palette » (vocabulaire MED)
  let migrated = false
  items = items.map((e) => {
    if (!String(e.name || '').startsWith('MED · Emplacement de tablette')) return e
    migrated = true
    const t = shelfTemplate(); t.id = e.id
    return { ...entryOf(t, e.scope), updatedAt: Date.now() }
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

const persist = () => adapter.writeAll(library.items)

export const getEntry = (id) => library.items.find((e) => e.id === id) || null
export const byScope = (scope) => library.items.filter((e) => e.scope === scope)

// Saves a template in the given scope; a new id is assigned when the template has
// none or moves to another scope. Returns the stored entry.
export async function saveToLibrary(tpl, scope, groupId = null) {
  if (!canWrite(scope)) throw new Error('Enregistrement non autorisé dans cet espace')
  if (apiMode) {
    const cur = tpl.id ? getEntry(tpl.id) : null
    const same = cur && cur.scope === scope
    const body = { id: same ? cur.serverId : null, scope: scopeToV2(scope), template: toSchemaV2({ ...tpl, scope }) }
    if (same) body.revision = cur.revision
    // groupe : celui choisi, sinon celui du modèle déjà enregistré, sinon le seul groupe de l'utilisateur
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

export async function renameEntry(id, name) {
  const e = getEntry(id)
  if (!e || !canWrite(e.scope)) return
  if (apiMode) {
    const { data } = await api.post('TemplateSave', { id: e.serverId, revision: e.revision, scope: scopeToV2(e.scope),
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
    const { data } = await api.post('TemplateDuplicate', { id: e.serverId, name: uniqueName(`${e.name} (copie)`) })
    const entry = entryFromRecord(data)
    replaceEntry(entry)
    return entry
  }
  const t = JSON.parse(JSON.stringify(e.template))
  t.id = null
  t.name = uniqueName(`${e.name} (copie)`)
  return saveToLibrary(t, 'personal')
}

export async function removeFromLibrary(id) {
  const e = getEntry(id)
  if (!e || !canWrite(e.scope)) return
  if (apiMode) await api.post('TemplateDelete', { id: e.serverId, revision: e.revision })
  library.items = library.items.filter((x) => x.id !== id)
  await persist()
}

export function uniqueName(base) {
  const names = new Set(library.items.map((e) => e.name))
  if (!names.has(base)) return base
  let n = 2
  while (names.has(`${base} (${n})`)) n++
  return `${base} (${n})`
}

// Parses and validates a template file; throws an Error with a user-facing message
export async function readTemplateFile(file) {
  if (!file) throw new Error('Aucun fichier.')
  if (!/\.json$/i.test(file.name) && file.type !== 'application/json') {
    throw new Error(`« ${file.name} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).`)
  }
  if (file.size > 5 * 1024 * 1024) throw new Error('Fichier trop volumineux (5 Mo au maximum).')
  let raw
  try {
    raw = JSON.parse(await file.text())
  } catch {
    throw new Error(`« ${file.name} » est illisible : le contenu n'est pas du JSON valide.`)
  }
  const ok = raw && typeof raw === 'object' && raw.label && typeof raw.label.width === 'number'
    && typeof raw.label.height === 'number' && Array.isArray(raw.elements)
  if (!ok) throw new Error(`« ${file.name} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.`)
  const tpl = normalizeTemplate(raw)
  tpl.id = null
  tpl.scope = 'file'
  return tpl
}
