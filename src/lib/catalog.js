// Catalogue des champs de la palette de l'éditeur. Démonstration : data/catalog.js (clés fictives op_*, ct_*,
// mo_*, lo_*). Greffon : GET Fields (mode editor) pour la table et le premier type du modèle (CONTRAT.md § e.6).
import { reactive, computed } from 'vue'
import { api, apiMode } from './api'
import { GROUPS } from '../data/catalog'

// Rubrique « Autres » : sources spéciales et formes, communes aux deux modes
const OTHER = GROUPS.find((g) => g.id === 'au')
const ICONS = ['flag', 'box', 'shapes', 'pin', 'layers']

export const catalog = reactive({ table: null, type: null, fields: [], loading: false, error: null })

export async function loadCatalog(table, type = null) {
  if (!apiMode || !table) return
  if (catalog.table === table && catalog.type === type && catalog.fields.length) return
  catalog.loading = true
  try {
    const { data } = await api.get('Fields', { table, type: type || null, mode: 'editor' })
    Object.assign(catalog, { table, type, fields: data.fields.filter((f) => f.enabled !== false), error: null })
  } catch (e) {
    catalog.error = e
  } finally {
    catalog.loading = false
  }
}

/** Rubriques de la palette : [{id, label, icon, fields: [{key, label, kind}]}]. */
export const paletteGroups = computed(() => {
  if (!apiMode) return GROUPS
  const by = new Map()
  for (const f of [...catalog.fields].sort((a, b) => a.rank - b.rank)) {
    const g = f.group || 'Fiche'
    if (!by.has(g)) by.set(g, [])
    by.get(g).push({ key: f.key, label: f.label, kind: 'text', def: f })
  }
  const groups = [...by.entries()].map(([label, fields], i) => ({ id: 'g' + i, label, icon: ICONS[i % ICONS.length], fields }))
  return [...groups, OTHER]
})

/** Définition à copier dans template.fields pour une clé du catalogue (D4). */
export function fieldDefinition(key) {
  const f = catalog.fields.find((x) => x.key === key)
  if (!f) return null
  const d = { label: f.label, group: f.group || '', kind: f.kind }
  if (f.kind === 'bundle') d.bundle = f.bundle
  else d.template = f.template
  if (f.options) d.options = f.options
  return d
}

/** Libellé d'un champ : définition copiée dans le modèle, sinon catalogue. */
export function catalogLabel(key) {
  return catalog.fields.find((x) => x.key === key)?.label || null
}
