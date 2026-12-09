// Sélection réelle de fiches (CONTRAT.md § g.4) : remplace data/context.js quand la page hôte du greffon
// fournit LABELSTUDIO_BOOT. Au démarrage, la sélection est figée (POST Selection) puis l'adresse porte
// sel= (un rechargement relit la même sélection). Les valeurs des champs dépendent du modèle choisi :
// elles sont lues par paquets de limits.recordsPerRequest (POST Records), avec la progression.
import { reactive } from 'vue'
import { api, apiMode, boot } from './api'
import { getEntry } from './library'
import { isFieldKey } from './template'

const KIND = {
  record: { kindLabel: 'Fiche', back: 'Retour à la fiche' },
  ids: { kindLabel: 'Sélection', back: 'Retour aux résultats' },
  set: { kindLabel: 'Ensemble', back: "Retour à l'ensemble" },
  find: { kindLabel: 'Recherche', back: 'Retour aux résultats' },
}

export const selection = reactive({
  ready: false, error: null, sel: null, kind: 'record', kindLabel: '', back: 'Fermer', title: '', table: null,
  ids: [], types: {}, count: 0, denied: 0, returnUrl: null,
  // fiches du modèle en cours : {_id, _type, _title, ...valeurs}
  records: [], recordsKey: null, loading: false, progress: 0, fieldErrors: {}, missing: 0,
})

function applySelection(d) {
  Object.assign(selection, {
    sel: d.sel, kind: d.kind, table: d.table, title: d.title, ids: d.ids || [], types: d.types || {}, count: d.count,
    denied: d.denied || 0, returnUrl: d.returnUrl || boot.returnUrl || null, ...KIND[d.kind],
  })
}

/** Fige ou relit la sélection de la page hôte. */
export async function initSelection() {
  if (!apiMode) return
  const c = boot.context || {}
  try {
    if (c.sel) {
      applySelection((await api.get('Selection', { sel: c.sel })).data)
    } else if (c.ctx && c.ctx !== 'none' && c.table) {
      const req = { kind: c.ctx, table: c.table, returnUrl: boot.returnUrl || null }
      if (c.ctx === 'record') req.id = c.id
      if (c.ctx === 'set') req.setId = c.setId
      if (c.ctx === 'find') req.findType = c.findType
      applySelection((await api.post('Selection', req)).data)
      // L'adresse porte désormais la sélection figée, plus le contexte
      const u = new URL(location.href)
      for (const k of ['ctx', 'id', 'set_id', 'find_type']) u.searchParams.delete(k)
      u.searchParams.set('sel', selection.sel)
      history.replaceState(history.state, '', u.toString())
    } else {
      Object.assign(selection, { kind: 'none', kindLabel: '', title: '', table: c.table || null, back: 'Fermer' })
    }
  } catch (e) {
    selection.error = e
  }
  selection.ready = true
}

function flatten(rv) {
  return { ...rv.values, _id: rv.id, _type: rv.type, _title: rv.title }
}

// Corps de Records pour un modèle : templateId s'il est enregistré, sinon ses champs
function fieldsRequest(template) {
  const e = template && template.id ? getEntry(template.id) : null
  if (e && e.serverId) return { key: 's' + e.serverId + ':' + e.revision, body: { templateId: e.serverId } }
  const fields = Object.entries(template?.fields || {}).filter(([k]) => isFieldKey(k) && !String(template.fields[k].template || '').startsWith('demo:'))
    .map(([key, definition]) => ({ key, definition }))
  return { key: 'f' + JSON.stringify(fields), body: { fields } }
}

async function fetchValues(table, ids, body, onBatch) {
  const per = (boot.limits && boot.limits.recordsPerRequest) || 1000
  const out = []
  let errors = {}
  let missing = 0
  for (let i = 0; i < ids.length; i += per) {
    const { data } = await api.post('Records', { table, ids: ids.slice(i, i + per), ...body })
    for (const r of data.records) out.push(flatten(r))
    errors = { ...errors, ...(data.fieldErrors || {}) }
    missing += (data.missing || []).length + (data.denied || []).length
    if (onBatch) onBatch(Math.min(ids.length, i + per))
  }
  return { records: out, errors, missing }
}

let pending = null
/** Charge les valeurs de toutes les fiches de la sélection pour ce modèle (sans effet en démonstration). */
export async function loadRecords(template) {
  if (!apiMode || !template || !selection.ids.length) return
  const { key, body } = fieldsRequest(template)
  if (selection.recordsKey === key) return
  if (pending && pending.key === key) return pending.p
  selection.loading = true
  selection.progress = 0
  const p = (async () => {
    try {
      if (!body.templateId && !body.fields.length) {
        selection.records = selection.ids.map((id) => ({ _id: id, _type: null, _title: '' }))
      } else {
        const r = await fetchValues(selection.table, selection.ids, body, (n) => { selection.progress = n })
        if (pending?.key !== key) return
        selection.records = r.records
        selection.fieldErrors = r.errors
        selection.missing = r.missing
      }
      selection.recordsKey = key
    } catch (e) {
      selection.error = e
    } finally {
      if (pending?.key === key) { selection.loading = false; pending = null }
    }
  })()
  pending = { key, p }
  return p
}

// Première fiche de la sélection, pour les vignettes : une requête par modèle, gardée en mémoire
const samples = reactive({})
export function sampleFor(template) {
  if (!apiMode || !template || !selection.ids.length) return null
  const { key, body } = fieldsRequest(template)
  if (!(key in samples)) {
    samples[key] = null
    if (body.templateId || body.fields.length) {
      fetchValues(selection.table, selection.ids.slice(0, 1), body)
        .then((r) => { samples[key] = r.records[0] || null })
        .catch(() => {})
    }
  }
  return samples[key]
}
