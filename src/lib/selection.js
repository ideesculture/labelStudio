// Selection of the host page, frozen at start-up (POST Selection); sel= in the URL lets a reload read it again.
// Values depend on the template: read in batches of limits.recordsPerRequest (POST Records)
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
  // for the current template: {_id, _type, _title, ...values}
  records: [], recordsKey: null, loading: false, progress: 0, fieldErrors: {}, missing: 0,
  // of the last loadRecords: shown with a way to read again
  recordsError: null,
})

function applySelection(d) {
  Object.assign(selection, {
    sel: d.sel, kind: d.kind, table: d.table, title: d.title, ids: d.ids || [], types: d.types || {}, count: d.count,
    denied: d.denied || 0, returnUrl: d.returnUrl || boot.returnUrl || null, ...KIND[d.kind],
  })
}

/** Freezes or reads again. */
export async function initSelection() {
  const c = boot.context
  try {
    if (c.sel) {
      applySelection((await api.get('Selection', { sel: c.sel })).data)
    } else if (c.ctx && c.ctx !== 'none' && c.table) {
      const req = { kind: c.ctx, table: c.table, returnUrl: boot.returnUrl || null }
      if (c.ctx === 'record') req.id = c.id
      if (c.ctx === 'set') req.setId = c.setId
      if (c.ctx === 'find') req.findType = c.findType
      applySelection((await api.post('Selection', req)).data)
      // the URL now carries the frozen selection instead of the context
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

/** Catalogue fields of a template with their definitions, without those of the demo. */
export const requestedFields = (template) => Object.entries(template.fields || {})
  .filter(([k, d]) => isFieldKey(k) && !String(d.template || '').startsWith('demo:'))
  .map(([key, definition]) => ({ key, definition }))

// templateId of a saved template, otherwise the fields
function fieldsRequest(template) {
  const e = template.id ? getEntry(template.id) : null
  if (e && e.serverId) return { key: 's' + e.serverId + ':' + e.revision, body: { templateId: e.serverId } }
  const fields = requestedFields(template)
  return { key: 'f' + JSON.stringify(fields), body: { fields } }
}

// priority: see PRIORITIES in lib/api.js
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
/** No effect in the demo. */
export async function loadRecords(template) {
  if (!apiMode || !selection.ids.length) return
  const { key, body } = fieldsRequest(template)
  if (selection.recordsKey === key) return
  if (pending && pending.key === key) return pending.p
  selection.loading = true
  selection.progress = 0
  selection.recordsError = null
  // reported for the previous template
  selection.fieldErrors = {}
  selection.missing = 0
  // set before the work starts: without fields, it ends synchronously and its finally block must find pending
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
      // values of another template must never be printed in place of these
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

// First record for the thumbnails: one request per template, the last SAMPLES_MAX answers are kept
const SAMPLES_MAX = 50
const samples = new Map() // key -> { record, promise }

/** null when there is nothing to read. */
export function sampleKey(template) {
  if (!apiMode || !selection.ids.length) return null
  const { key, body } = fieldsRequest(template)
  return body.templateId || body.fields.length ? key : null
}

/** record: null until read, or when it cannot be read; promise: resolved with the record. One request per key. */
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
    // after the actions the user waits for
    s.promise = fetchValues(selection.table, selection.ids.slice(0, 1), body, null, 'background')
      .then((r) => (s.record = r.records[0] || null))
      .catch(() => null)
    if (samples.size >= SAMPLES_MAX) samples.delete(samples.keys().next().value)
  }
  samples.set(key, s)
  return s
}
