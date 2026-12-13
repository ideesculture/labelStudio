// Demonstration adapter: what the stand-alone demo needs and the plugin must not ship (fictitious field
// catalogue and records, Inrap vocabulary, simulated installation and configuration, administrator switch). The
// plugin build replaces this module by demo.greffon.js (vite.config.js), which has the same exports and no data;
// generic code reaches the demonstration only through these exports. Demo data stays in French on purpose.
import { reactive, watch } from 'vue'
import { GROUPS, FIELD_MAP } from './catalog.js'
import { readItem, writeItem } from '../lib/storage.js'

/* ---------- Fictitious field catalogue (keys op_*, ct_*, mo_*, lo_*) ---------- */

/** Palette groups of the fictitious catalogue. */
export const DEMO_GROUPS = GROUPS

/** Field of the fictitious catalogue ({ key, label, kind, w?, h? }), or null. */
export const demoField = (key) => FIELD_MAP[key] || null

/** Fields of the generic default label (record number, label, related people, location). */
export const DEMO_DEFAULT_KEYS = { idno: 'ct_id', label: 'op_nom', people: 'op_responsable', place: 'lo_emplacement' }

/** Source of a new barcode or QR code: the container identifier. */
export const DEMO_CODE_SOURCE = 'ct_id'

/** Demo record shown in lists: { id, title, summary }, or null for a record that is not from the demo. */
export function describeDemoRecord(r) {
  if (!r || !r.ct_id) return null
  return { id: r.ct_id, title: `${r.ct_id} — ${r.mo_categorie}`, summary: `${r.op_nom} · ${r.mo_categorie}` }
}

/* ---------- Template library: group of the user and vocabulary of the shared scopes ---------- */

export const DEMO_GROUP = { name: 'Méditerranée', code: 'MED' }
export const DEMO_WORDING = {
  group: 'Ma région', groupBadge: 'Région', groupHint: 'tous les agents de la région',
  all: 'National', allBadge: 'National', allHint: 'Toutes les régions',
}

/* ---------- Installation screen: simulated state of the plugin ---------- */

export const DEMO_STATUS = {
  // same marker as data/context.js: outils/paquet.sh refuses a plugin build that contains it
  demoMarker: 'ls-demo-context-v1',
  schema: { state: 'ok', version: 1, latest: 1, pending: [], missingTables: [], history: [{ version: 1, name: 'initial', appliedOn: '2026-12-09T10:00:00+01:00', appliedBy: 'administrator' }] },
  engine: { state: 'ok', name: 'wkhtmltopdf', version: '0.12.6.1', patchedQt: true, path: '/usr/local/bin/wkhtmltopdf', source: 'path', reason: null, renderVersion: '1.0.0' },
  rights: { configure: true },
  pluginVersion: '1.0.0',
}

/* ---------- Configuration screen: simulated tables and fields ---------- */

export const DEMO_CONFIG_TABLES = [
  { table: 'ca_objects', name: 'Objets', types: [{ code: 'contenant', name: 'Contenant' }, { code: 'mobilier', name: 'Mobilier' }, { code: 'prelevement', name: 'Prélèvement' }] },
  { table: 'ca_collections', name: 'Collections', types: [{ code: 'operations', name: 'Opération' }] },
  { table: 'ca_storage_locations', name: 'Emplacements', types: [{ code: 'palette', name: 'Palette' }, { code: 'tablette', name: 'Tablette' }] },
  { table: 'ca_entities', name: 'Entités', types: [{ code: 'ind', name: 'Personne' }, { code: 'org', name: 'Organisme' }] },
]

/** Fields of the configuration screen, built from the fictitious catalogue. */
export function demoConfigFields() {
  let rank = 0
  return GROUPS.flatMap((g) => g.fields.map((f) => ({
    key: 't_' + f.key, label: f.label, group: g.label, kind: 'template', template: 'demo:' + f.key,
    enabled: !/poids|volume|classe/.test(f.key), rank: rank++, source: 'default', typeCode: null,
  })))
}

/* ---------- Administrator switch (may save shared templates) ---------- */

const LS_ADMIN = 'labelstudio.admin.v1'

export const demoSession = reactive({ admin: false })

/** Restores the switch of the previous session and keeps it saved (startup.js). */
export function initDemo() {
  demoSession.admin = readItem(LS_ADMIN) === '1'
  watch(() => demoSession.admin, (v) => writeItem(LS_ADMIN, v ? '1' : '0'))
}
