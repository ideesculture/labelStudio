// Template library with three origins: shared (national / region), personal, file.
// The storage adapter is async so that the localStorage implementation can later
// be replaced by a server API with the same shape.
import { reactive, watch } from 'vue'
import { normalizeTemplate, uid } from './template.js'
import { exampleTemplates, shelfTemplate } from '../data/examples.js'

const LS_LIB = 'labelstudio.library.v1'
const LS_ADMIN = 'labelstudio.admin.v1'

export const REGION = 'Méditerranée'
export const REGION_CODE = 'MED'

export const SCOPES = {
  national: { label: 'National', badge: 'National', icon: 'globe', shared: true },
  region: { label: 'Ma région', badge: 'Région', icon: 'pin', shared: true },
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

export const canWrite = (scope) => scope === 'personal' || (session.admin && (scope === 'national' || scope === 'region'))

function entryOf(tpl, scope) {
  const t = JSON.parse(JSON.stringify({ ...tpl, scope }))
  return { id: tpl.id, name: tpl.name, scope, updatedAt: Date.now(), template: t }
}

const SEED_SCOPES = ['national', 'national', 'region', 'region']

export async function loadLibrary() {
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
export async function saveToLibrary(tpl, scope) {
  if (!canWrite(scope)) throw new Error('Enregistrement non autorisé dans cet espace')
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
  e.name = name
  e.template.name = name
  e.updatedAt = Date.now()
  await persist()
}

export async function duplicateEntry(id) {
  const e = getEntry(id)
  if (!e) return null
  const t = JSON.parse(JSON.stringify(e.template))
  t.id = null
  t.name = uniqueName(`${e.name} (copie)`)
  return saveToLibrary(t, 'personal')
}

export async function removeFromLibrary(id) {
  const e = getEntry(id)
  if (!e || !canWrite(e.scope)) return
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
