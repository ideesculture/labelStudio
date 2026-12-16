// Field catalogue of the palette: fictitious (demo), or GET Fields for the table and type of the template (plugin)
import { reactive, computed } from 'vue'
import { api, apiMode } from './api'
import { OTHER_GROUP } from './fields'
import { DEMO_GROUPS } from '../data/demo'
import { t } from './i18n'

const ICONS = ['flag', 'box', 'shapes', 'pin', 'layers']

// loaded: read, even if the table has no field; error: of the last reading
export const catalog = reactive({ table: null, type: null, fields: [], loaded: false, loading: false, error: null })

// An answer to an older request is ignored
let seq = 0
let pending = null // { table, type, promise } of the request in progress

/** Plugin only. Kept once read, even when empty; read again after a failure, or with force. */
export function loadCatalog(table, type = null, { force = false } = {}) {
  if (!apiMode || !table) return Promise.resolve()
  type = type || null
  if (pending && pending.table === table && pending.type === type) return pending.promise
  if (!force && !pending && catalog.loaded && catalog.table === table && catalog.type === type) return Promise.resolve()
  const n = ++seq
  catalog.loading = true
  // the fields of the previous table or type are not offered meanwhile
  if (catalog.table !== table || catalog.type !== type) Object.assign(catalog, { table, type, fields: [], loaded: false, error: null })
  const promise = (async () => {
    try {
      const { data } = await api.get('Fields', { table, type, mode: 'editor' })
      if (n !== seq) return
      Object.assign(catalog, { table, type, fields: data.fields.filter((f) => f.enabled !== false), loaded: true, error: null })
    } catch (e) {
      if (n !== seq) return
      // the fields of another table must not stay offered for this one
      Object.assign(catalog, { table, type, fields: [], loaded: false, error: e })
    } finally {
      if (n === seq) {
        catalog.loading = false
        pending = null
      }
    }
  })()
  pending = { table, type, promise }
  return promise
}

/** Button “Retry” of the palette. */
export function reloadCatalog() {
  return loadCatalog(catalog.table, catalog.type, { force: true })
}

export const paletteGroups = computed(() => {
  if (!apiMode) return [...DEMO_GROUPS, OTHER_GROUP]
  const by = new Map()
  for (const f of [...catalog.fields].sort((a, b) => a.rank - b.rank)) {
    const g = f.group || t('Record')
    if (!by.has(g)) by.set(g, [])
    by.get(g).push({ key: f.key, label: f.label, kind: 'text', def: f })
  }
  const groups = [...by.entries()].map(([label, fields], i) => ({ id: 'g' + i, label, icon: ICONS[i % ICONS.length], fields }))
  // common to the demo and the plugin
  return [...groups, OTHER_GROUP]
})

export function fieldDefinition(key) {
  const f = catalog.fields.find((x) => x.key === key)
  if (!f) return null
  const d = { label: f.label, group: f.group || '', kind: f.kind }
  if (f.kind === 'bundle') d.bundle = f.bundle
  else d.template = f.template
  if (f.options) d.options = f.options
  return d
}
