// Real selection of records (CONTRAT.md § g.4): replaces data/context.js when the plugin host page
// provides LABELSTUDIO_BOOT. At start-up, the selection is frozen (POST Selection), then the URL carries
// sel= (a reload reads the same selection again). Field values depend on the chosen template:
// they are read in batches of limits.recordsPerRequest (POST Records), with progress reporting.
import { reactive } from 'vue'
import { api, apiMode, boot } from './api'
import { getEntry } from './library'
import { isFieldKey } from './template'
import { t } from './i18n'

const KIND = {
  record: { kindLabel: t('Record'), back: t('Back to the record') },
  ids: { kindLabel: t('Selection'), back: t('Back to the results') },
  set: { kindLabel: t('Set'), back: t('Back to the set') },
  find: { kindLabel: t('Search'), back: t('Back to the results') },
}

/** @type {import('../types.js').Selection} */
export const selection = reactive({
  ready: false, error: null, sel: null, kind: 'record', kindLabel: '', back: t('Close'), title: '', table: null,
  ids: [], types: {}, count: 0, denied: 0, returnUrl: null,
  // records for the current template: {_id, _type, _title, ...values}
  records: [], recordsKey: null, loading: false, progress: 0, fieldErrors: {}, missing: 0,
  // error of the last record reading (loadRecords): shown by the print screens with a way to read again
  recordsError: null,
})

function applySelection(d) {
  Object.assign(selection, {
    sel: d.sel, kind: d.kind, table: d.table, title: d.title, ids: d.ids || [], types: d.types || {}, count: d.count,
    denied: d.denied || 0, returnUrl: d.returnUrl || boot.returnUrl || null, ...KIND[d.kind],
  })
}

/** Freezes or re-reads the selection of the host page. */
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
      // The URL now carries the frozen selection, no longer the context
      const u = new URL(location.href)
      for (const k of ['ctx', 'id', 'set_id', 'find_type']) u.searchParams.delete(k)
      u.searchParams.set('sel', selection.sel)
      history.replaceState(history.state, '', u.toString())
    } else {
      Object.assign(selection, { kind: 'none', kindLabel: '', title: '', table: c.table || null, back: t('Close') })
    }
  } catch (e) {
    selection.error = e
  }
  selection.ready = true
}

function flatten(rv) {
  return { ...rv.values, _id: rv.id, _type: rv.type, _title: rv.title }
}

// Records request body for a template: templateId if it is saved, otherwise its fields
function fieldsRequest(template) {
  const e = template && template.id ? getEntry(template.id) : null
  if (e && e.serverId) return { key: 's' + e.serverId + ':' + e.revision, body: { templateId: e.serverId } }
  const fields = Object.entries(template?.fields || {}).filter(([k]) => isFieldKey(k) && !String(template.fields[k].template || '').startsWith('demo:'))
    .map(([key, definition]) => ({ key, definition }))
  return { key: 'f' + JSON.stringify(fields), body: { fields } }
}

// priority: of the Records requests in the POST queue (lib/api.js PRIORITIES)
async function fetchValues(table, ids, body, onBatch, priority = 'user') {
  const per = (boot.limits && boot.limits.recordsPerRequest) || 1000
  const out = []
  let errors = {}
  let missing = 0
  for (let i = 0; i < ids.length; i += per) {
    const { data } = await api.post('Records', { table, ids: ids.slice(i, i + per), ...body }, { priority })
    for (const r of data.records) out.push(flatten(r))
    errors = { ...errors, ...(data.fieldErrors || {}) }
    missing += (data.missing || []).length + (data.denied || []).length
    if (onBatch) onBatch(Math.min(ids.length, i + per))
  }
  return { records: out, errors, missing }
}

let pending = null
/** Loads the values of all the records of the selection for this template (no effect in the demo). */
export async function loadRecords(template) {
  if (!apiMode || !template || !selection.ids.length) return
  const { key, body } = fieldsRequest(template)
  if (selection.recordsKey === key) return
  if (pending && pending.key === key) return pending.p
  selection.loading = true
  selection.progress = 0
  selection.recordsError = null
  // what the server reports for the previous template no longer applies
  selection.fieldErrors = {}
  selection.missing = 0
  // pending is set before the work starts: without fields to read, the work ends synchronously and its
  // finally block must already find it
  const job = { key, p: null }
  pending = job
  job.p = (async () => {
    try {
      if (!body.templateId && !body.fields.length) {
        selection.records = selection.ids.map((id) => ({ _id: id, _type: null, _title: '' }))
      } else {
        const r = await fetchValues(selection.table, selection.ids, body, (n) => { selection.progress = n })
        if (pending !== job) return
        selection.records = r.records
        selection.fieldErrors = r.errors
        selection.missing = r.missing
      }
      selection.recordsKey = key
    } catch (e) {
      // values of another template must not be printed in place of these: the records are emptied
      if (pending === job) {
        selection.records = []
        selection.recordsKey = null
        selection.recordsError = e
      }
    } finally {
      if (pending === job) { selection.loading = false; pending = null }
    }
  })()
  return job.p
}

// First record of the selection for the thumbnails (TemplateThumb): one request per template, the answers of
// the last SAMPLES_MAX templates kept in memory. Key: that of the record request (saved template and revision,
// or fields of the template).
const SAMPLES_MAX = 50
const samples = new Map() // key -> { record, promise }

/** Key of the first record of the selection for this template; null when there is nothing to read. */
export function sampleKey(template) {
  if (!apiMode || !template || !selection.ids.length) return null
  const { key, body } = fieldsRequest(template)
  return body.templateId || body.fields.length ? key : null
}

/**
 * First record of the selection for this template: { record, promise }. record: the record already read (null
 * until then, or when it cannot be read); promise: resolved with the record. One request per key.
 */
export function readSample(template) {
  const key = sampleKey(template)
  if (!key) return { record: null, promise: Promise.resolve(null) }
  let s = samples.get(key)
  if (s) {
    // most recently used last: the oldest is dropped first
    samples.delete(key)
  } else {
    const { body } = fieldsRequest(template)
    s = { record: null, promise: null }
    // thumbnail: after the actions of the user waiting with it
    s.promise = fetchValues(selection.table, selection.ids.slice(0, 1), body, null, 'background')
      .then((r) => (s.record = r.records[0] || null))
      .catch(() => null)
    if (samples.size >= SAMPLES_MAX) samples.delete(samples.keys().next().value)
  }
  samples.set(key, s)
  return s
}
