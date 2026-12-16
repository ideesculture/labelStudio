// What the demo needs and the plugin must not ship: replaced by demo.greffon.js (same exports, no data) in the plugin
// build (vite.config.js). Data in French on purpose
import { reactive, watch } from 'vue'
import { GROUPS, FIELD_MAP } from './catalog.js'
import { readItem, writeItem } from '../lib/storage.js'

export const DEMO_GROUPS = GROUPS

export const demoField = (key) => FIELD_MAP[key] || null

/** Fields of the default label. */
export const DEMO_DEFAULT_KEYS = { idno: 'ct_id', label: 'op_nom', people: 'op_responsable', place: 'lo_emplacement' }

/** Source of a new barcode or QR code. */
export const DEMO_CODE_SOURCE = 'ct_id'

/** { id, title, summary }, or null for a record that is not from the demo. */
export function describeDemoRecord(r) {
  if (!r || !r.ct_id) return null
  return { id: r.ct_id, title: `${r.ct_id} — ${r.mo_categorie}`, summary: `${r.op_nom} · ${r.mo_categorie}` }
}

export const DEMO_GROUP = { name: 'Méditerranée', code: 'MED' }
export const DEMO_WORDING = {
  group: 'Ma région', groupBadge: 'Région', groupHint: 'tous les agents de la région',
  all: 'National', allBadge: 'National', allHint: 'Toutes les régions',
}

export const DEMO_STATUS = {
  // outils/paquet.sh refuses a plugin build that contains this marker (also in data/context.js)
  demoMarker: 'ls-demo-context-v1',
  schema: { state: 'ok', version: 1, latest: 1, pending: [], missingTables: [] },
  engine: { state: 'ok', name: 'wkhtmltopdf', version: '0.12.6.1', patchedQt: true, path: '/usr/local/bin/wkhtmltopdf', source: 'path' },
  rights: { configure: true },
  pluginVersion: '1.1.3',
}

export const DEMO_CONFIG_TABLES = [
  { table: 'ca_objects', name: 'Objets', types: [{ code: 'contenant', name: 'Contenant' }, { code: 'mobilier', name: 'Mobilier' }, { code: 'prelevement', name: 'Prélèvement' }] },
  { table: 'ca_collections', name: 'Collections', types: [{ code: 'operations', name: 'Opération' }] },
  { table: 'ca_storage_locations', name: 'Emplacements', types: [{ code: 'palette', name: 'Palette' }, { code: 'tablette', name: 'Tablette' }] },
  { table: 'ca_entities', name: 'Entités', types: [{ code: 'ind', name: 'Personne' }, { code: 'org', name: 'Organisme' }] },
]

export function demoConfigFields() {
  let rank = 0
  return GROUPS.flatMap((g) => g.fields.map((f) => ({
    key: 't_' + f.key, label: f.label, group: g.label, kind: 'template', template: 'demo:' + f.key,
    enabled: !/poids|volume|classe/.test(f.key), rank: rank++, source: 'default',
  })))
}

const LS_ADMIN = 'labelstudio.admin.v1'

export const demoSession = reactive({ admin: false })

export function initDemo() {
  demoSession.admin = readItem(LS_ADMIN) === '1'
  watch(() => demoSession.admin, (v) => writeItem(LS_ADMIN, v ? '1' : '0'))
}
