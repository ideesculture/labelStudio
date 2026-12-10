import { reactive, watch, computed, ref } from 'vue'
import { createDefaultTemplate, normalizeTemplate, elementFromField, baseElement, uid, toSchemaV2, isFieldKey } from './lib/template.js'
import { CONTEXTS } from './data/context.js'
import { printLabels } from './lib/printing.js'
import { api, apiMode } from './lib/api.js'
import { selection } from './lib/selection.js'
import { catalog, loadCatalog, fieldDefinition } from './lib/catalog.js'
import { round, clamp } from './lib/units.js'
import { library, loadLibrary, getEntry, saveToLibrary, canWrite } from './lib/library.js'
import { t } from './lib/i18n.js'

const LS_TPL = 'labelstudio.template.v1'
const LS_UI = 'labelstudio.ui.v1'

let pristineDefault = false
function loadTemplate() {
  try {
    const raw = localStorage.getItem(LS_TPL)
    if (raw) return normalizeTemplate(JSON.parse(raw))
  } catch (e) {
    console.warn('Unreadable local template, default template loaded', e)
  }
  pristineDefault = true
  // Plugin: only the background band until the field catalogue is known (see below)
  return apiMode ? createDefaultTemplate({ table: selection.table || 'ca_objects', keys: {} }) : createDefaultTemplate()
}

/**
 * Default template. Demo: fictitious fields. Plugin: fields from the table's catalogue, found in
 * nearly every instance (number, label, related people, location); a field missing from the
 * catalogue is simply left out, so that no unknown field appears in a new template.
 */
export async function defaultTemplate(table) {
  if (!apiMode) return createDefaultTemplate()
  const tbl = table || 'ca_objects'
  await loadCatalog(tbl, null)
  const list = catalog.table === tbl ? catalog.fields : []
  const has = (k) => list.some((f) => f.key === k)
  const first = (...ks) => ks.find(has) || null
  const keys = {
    idno: first(tbl + '.idno', tbl + '.idno_stub'),
    label: first(tbl + '.preferred_labels', tbl + '.preferred_labels.displayname', tbl + '.preferred_labels.name'),
    people: first('t_ca_entities_preferred_labels'),
    place: first('t_emplacement', 't_ca_storage_locations_preferred_labels', 't_parent_preferred_labels'),
  }
  const fields = {}
  for (const k of Object.values(keys)) if (k) fields[k] = fieldDefinition(k)
  return createDefaultTemplate({ table: tbl, keys, fields })
}

function loadUi() {
  try { return JSON.parse(localStorage.getItem(LS_UI) || '{}') } catch { return {} }
}

const savedUi = loadUi()

export const state = reactive({
  template: loadTemplate(),
  ui: {
    view: savedUi.view === 'sheet' ? 'sheet' : 'label',
    mode: savedUi.mode === 'fields' ? 'fields' : 'filled',
    zoom: 3,
    sheetZoom: 0.5,
    grid: { show: true, snap: true, step: 1, ...(savedUi.grid || {}) },
    smartGuides: savedUi.smartGuides ?? true,
    // Properties panel always starts collapsed; it is reopened on demand
    panelOpen: false,
    panelTab: 'label',
    record: 0,
    selected: [],
    cursor: null,
    spaceDown: false,
    printing: false,
    savedAt: null,
    toast: null,
  },
})

// Preview records of the editor: simulated contexts (demo); with the plugin, the first 20 records
// of the selection or, without a selection, the first 10 readable records of the template's table,
// read with the fields of the current template
const EDITOR_RECORDS = 20
const EDITOR_SAMPLE = 10
export const records = reactive(apiMode ? [{}] : [...CONTEXTS.set.records, ...CONTEXTS.search.records])
if (apiMode) {
  let seq = 0
  watch(() => JSON.stringify([selection.ready, state.template.fields, state.template.table, selection.table, selection.ids.slice(0, EDITOR_RECORDS)]), async () => {
    // the host page's selection must be known first: otherwise the table sample would be read for nothing
    if (!selection.ready) return
    const n = ++seq
    const ids = selection.ids.slice(0, EDITOR_RECORDS)
    const fields = Object.entries(state.template.fields || {}).filter(([k, d]) => isFieldKey(k) && !String(d.template || '').startsWith('demo:'))
      .map(([key, definition]) => ({ key, definition }))
    const table = ids.length ? selection.table : (state.template.table || selection.table || 'ca_objects')
    try {
      const { data } = await api.post('Records', { table, ...(ids.length ? { ids } : { sample: EDITOR_SAMPLE }), fields })
      if (n !== seq) return
      const list = data.records.map((r) => ({ ...r.values, _id: r.id, _type: r.type, _title: r.title }))
      records.splice(0, records.length, ...(list.length ? list : [{}]))
    } catch {
      // preview without values
      if (n === seq) records.splice(0, records.length, ...(ids.length ? ids.map((id) => ({ _id: id })) : [{}]))
    }
    if (state.ui.record >= records.length) state.ui.record = 0
  }, { immediate: true })
  watch(() => state.template.table || selection.table, (tbl) => loadCatalog(tbl, state.template.types?.[0] || null), { immediate: true })
  // No local template: as soon as the catalogue is known, the default template gets its fields,
  // unless the user has already edited or opened something else
  if (pristineDefault) {
    const initial = JSON.stringify(state.template)
    const stop = watch(() => catalog.fields.length, async (n) => {
      if (!n) return
      stop()
      const tpl = await defaultTemplate(catalog.table)
      if (JSON.stringify(state.template) === initial) openTemplate(tpl, { asNew: true })
    })
  }
}

// Imperative hooks registered by the active view (zoom commands)
export const viewApi = { fit: null, actual: null, zoomIn: null, zoomOut: null }

watch(
  () => [state.ui.view, state.ui.mode, state.ui.grid, state.ui.smartGuides, state.ui.panelOpen],
  () => {
    const { view, mode, grid, smartGuides, panelOpen } = state.ui
    localStorage.setItem(LS_UI, JSON.stringify({ view, mode, grid, smartGuides, panelOpen }))
  },
  { deep: true },
)

/* ---------- History (snapshot based) ---------- */

const undoStack = []
const redoStack = []
export const history = reactive({ canUndo: false, canRedo: false })
let last = JSON.stringify(state.template)
let paused = 0
let timer = null

function persist(s) {
  try {
    localStorage.setItem(LS_TPL, s)
    state.ui.savedAt = Date.now()
  } catch (e) {
    console.warn(e)
  }
}

function syncHistory() {
  history.canUndo = undoStack.length > 0
  history.canRedo = redoStack.length > 0
}

export function checkpoint() {
  clearTimeout(timer)
  timer = null
  const cur = JSON.stringify(state.template)
  if (cur === last) return
  undoStack.push(last)
  if (undoStack.length > 200) undoStack.shift()
  redoStack.length = 0
  last = cur
  persist(cur)
  syncHistory()
}

watch(() => state.template, () => {
  if (paused) return
  clearTimeout(timer)
  timer = setTimeout(checkpoint, 300)
}, { deep: true })

export function pauseHistory() { paused++ }
export function resumeHistory() {
  paused = Math.max(0, paused - 1)
  if (!paused) checkpoint()
}

function restore(s) {
  state.template = JSON.parse(s)
  persist(s)
  const ids = new Set(state.template.elements.map((e) => e.id))
  state.ui.selected = state.ui.selected.filter((id) => ids.has(id))
  syncHistory()
}

export function undo() {
  checkpoint()
  if (!undoStack.length) return
  redoStack.push(last)
  last = undoStack.pop()
  restore(last)
}

export function redo() {
  checkpoint()
  if (!redoStack.length) return
  undoStack.push(last)
  last = redoStack.pop()
  restore(last)
}

/* ---------- Selection ---------- */

export const selectedEls = computed(() =>
  state.template.elements.filter((e) => state.ui.selected.includes(e.id)),
)

export function select(ids) {
  state.ui.selected = [...ids]
}

export function toggleSelect(id) {
  const s = state.ui.selected
  state.ui.selected = s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
}

export function selectAll() {
  state.ui.selected = state.template.elements.filter((e) => !e.locked && !e.hidden).map((e) => e.id)
}

export function bbox(els) {
  if (!els.length) return null
  const x1 = Math.min(...els.map((e) => e.x))
  const y1 = Math.min(...els.map((e) => e.y))
  const x2 = Math.max(...els.map((e) => e.x + e.w))
  const y2 = Math.max(...els.map((e) => e.y + e.h))
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }
}

/* ---------- Element actions ---------- */

export function addField(key, cx, cy) {
  const L = state.template.label
  const el = elementFromField(key)
  if (apiMode) {
    // Codes: record number by default; catalogue field: its definition is copied into the template (D4)
    const table = state.template.table || selection.table || 'ca_objects'
    if ((el.type === 'barcode' || el.type === 'qr') && !isFieldKey(el.source)) el.source = table + '.idno'
    if (isFieldKey(el.source) && !state.template.fields[el.source]) {
      const def = fieldDefinition(el.source) || (el.source === table + '.idno' ? { label: t('Number'), group: t('Record'), kind: 'bundle', bundle: el.source } : null)
      if (def) state.template.fields[el.source] = def
    }
  }
  el.w = Math.min(el.w, Math.max(1, L.width - 2 * L.safety))
  el.h = Math.min(el.h, Math.max(0.5, L.height - 2 * L.safety))
  if (el.type === 'qr') el.w = el.h = Math.min(el.w, el.h)
  const px = cx ?? L.width / 2
  const py = cy ?? L.height / 2
  let x = px - el.w / 2
  let y = py - el.h / 2
  if (state.ui.grid.snap) {
    const s = state.ui.grid.step
    x = Math.round(x / s) * s
    y = Math.round(y / s) * s
  }
  el.x = round(clamp(x, 0, Math.max(0, L.width - el.w)))
  el.y = round(clamp(y, 0, Math.max(0, L.height - el.h)))
  state.template.elements.push(el)
  state.ui.selected = [el.id]
  state.ui.panelTab = 'element'
  return el
}

/* ---------- Images (JPEG only, small, embedded in the template) ---------- */

export const IMAGE_MAX_BYTES = 200 * 1024

// Registers an image in the template library; returns its entry
export function registerImage({ name, src, width, height }) {
  if (!state.template.images) state.template.images = []
  const img = { id: uid(), name, src, width, height }
  state.template.images.push(img)
  return img
}

export function removeImage(id) {
  state.template.images = (state.template.images || []).filter((i) => i.id !== id)
  state.template.elements = state.template.elements.filter((e) => e.type !== 'image' || e.imageId !== id)
}

export function imageById(id) {
  return (state.template.images || []).find((i) => i.id === id) || null
}

// Places an image element on the label, sized to fit while keeping its ratio
export function addImage(id, cx, cy) {
  const img = imageById(id)
  if (!img) return null
  const L = state.template.label
  const el = baseElement('image')
  const maxW = Math.max(1, L.width - 2 * L.safety)
  const maxH = Math.max(1, L.height - 2 * L.safety)
  const ratio = img.width && img.height ? img.width / img.height : 1
  let w = Math.min(25, maxW)
  let h = w / ratio
  if (h > maxH) { h = maxH; w = h * ratio }
  Object.assign(el, { imageId: id, fileName: img.name, fit: 'contain', w: round(w), h: round(h) })
  el.style.padding = 0
  const px = cx ?? L.width / 2
  const py = cy ?? L.height / 2
  el.x = round(clamp(px - w / 2, 0, Math.max(0, L.width - w)))
  el.y = round(clamp(py - h / 2, 0, Math.max(0, L.height - h)))
  state.template.elements.push(el)
  state.ui.selected = [el.id]
  return el
}

export function removeSelected() {
  const ids = new Set(state.ui.selected)
  state.template.elements = state.template.elements.filter((e) => !ids.has(e.id) || e.locked)
  state.ui.selected = []
}

export function duplicateSelected() {
  const copies = selectedEls.value.map((e) => {
    const c = JSON.parse(JSON.stringify(e))
    c.id = uid()
    c.x = round(e.x + 2)
    c.y = round(e.y + 2)
    c.locked = false
    return c
  })
  if (!copies.length) return
  state.template.elements.push(...copies)
  state.ui.selected = copies.map((c) => c.id)
}

export function nudge(dx, dy) {
  for (const e of selectedEls.value) {
    if (e.locked) continue
    e.x = round(e.x + dx)
    e.y = round(e.y + dy)
  }
}

// Aligns the selection (to its bounding box, or to the label for a single element)
export function align(mode) {
  const els = selectedEls.value.filter((e) => !e.locked)
  if (!els.length) return
  const L = state.template.label
  const ref = els.length > 1 ? bbox(els) : { x: 0, y: 0, w: L.width, h: L.height }
  for (const e of els) {
    if (mode === 'left') e.x = ref.x
    if (mode === 'hcenter') e.x = ref.x + (ref.w - e.w) / 2
    if (mode === 'right') e.x = ref.x + ref.w - e.w
    if (mode === 'top') e.y = ref.y
    if (mode === 'vcenter') e.y = ref.y + (ref.h - e.h) / 2
    if (mode === 'bottom') e.y = ref.y + ref.h - e.h
    e.x = round(e.x)
    e.y = round(e.y)
  }
}

export function distribute(axis) {
  const els = selectedEls.value.filter((e) => !e.locked)
  if (els.length < 3) return
  const p = axis === 'x' ? 'x' : 'y'
  const s = axis === 'x' ? 'w' : 'h'
  const sorted = [...els].sort((a, b) => a[p] - b[p])
  const first = sorted[0]
  const lastEl = sorted[sorted.length - 1]
  const total = sorted.reduce((acc, e) => acc + e[s], 0)
  const gap = (lastEl[p] + lastEl[s] - first[p] - total) / (sorted.length - 1)
  let pos = first[p]
  for (const e of sorted) {
    e[p] = round(pos)
    pos += e[s] + gap
  }
}

export function reorder(dir) {
  const list = state.template.elements
  const ids = new Set(state.ui.selected)
  if (!ids.size) return
  if (dir === 'front' || dir === 'back') {
    const sel = list.filter((e) => ids.has(e.id))
    const rest = list.filter((e) => !ids.has(e.id))
    state.template.elements = dir === 'front' ? [...rest, ...sel] : [...sel, ...rest]
    return
  }
  const arr = [...list]
  if (dir === 'up') {
    for (let i = arr.length - 2; i >= 0; i--)
      if (ids.has(arr[i].id) && !ids.has(arr[i + 1].id)) [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
  } else {
    for (let i = 1; i < arr.length; i++)
      if (ids.has(arr[i].id) && !ids.has(arr[i - 1].id)) [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]]
  }
  state.template.elements = arr
}

export function moveElement(from, to) {
  const arr = [...state.template.elements]
  const [el] = arr.splice(from, 1)
  arr.splice(to, 0, el)
  state.template.elements = arr
}

/* ---------- Template actions ---------- */

export function toast(msg, kind = 'info') {
  state.ui.toast = { msg, kind, t: Date.now() }
  const stamp = state.ui.toast.t
  setTimeout(() => { if (state.ui.toast?.t === stamp) state.ui.toast = null }, 3200)
}

export async function newTemplate(table = null) {
  const tpl = await defaultTemplate(table || state.template.table || selection.table || 'ca_objects')
  openTemplate(tpl, { asNew: true })
}

export function exportTemplate() {
  const data = JSON.stringify(toSchemaV2(state.template), null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const a = document.createElement('a')
  const slug = (state.template.name || 'modele')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
  a.href = URL.createObjectURL(blob)
  a.download = slug ? t('label-{slug}.json', { slug }) : t('label-template.json')
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  toast(t('Template exported'))
}

export function importTemplate(json) {
  const tpl = normalizeTemplate(typeof json === 'string' ? JSON.parse(json) : json)
  tpl.id = null
  tpl.scope = 'file'
  openTemplate(tpl, { asNew: true })
  toast(t('Template “{name}” loaded from the file', { name: tpl.name }))
}

export function setLabelSize(w, h) {
  const L = state.template.label
  L.width = round(w)
  L.height = round(h)
}

// Test sheet of the editor: current template (not saved), sample records.
// PDF made by the server (Q13); printed by the browser in the demo.
export async function printSheet() {
  if (state.ui.printing) return
  checkpoint()
  state.ui.printing = true
  try {
    const tpl = JSON.parse(JSON.stringify(state.template))
    const res = await printLabels({
      template: tpl, templateId: null, sheet: tpl.sheet, records, table: tpl.table || 'ca_objects', sel: null,
      context: 'editor', device: 'desktop', download: false,
    })
    if (res.engine === 'server') toast(t('Test sheet ready: {labels} label(s), {pages} page(s)', { labels: res.labels, pages: res.pages }))
  } catch (err) {
    console.error(err)
    toast(err.message || t('Printing the test sheet failed'), 'error')
  } finally {
    state.ui.printing = false
  }
}

/* ---------- Library documents (open / save / save as) ---------- */

// Canonical JSON (sorted keys) to compare the editor content with the saved version
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']'
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  return JSON.stringify(v ?? null)
}

const savedCanon = ref(null)
export const dirty = computed(() => savedCanon.value === null || canon(state.template) !== savedCanon.value)
export const canSaveInPlace = computed(() => !!state.template.id && !!getEntry(state.template.id) && canWrite(state.template.scope))

export async function initLibrary(table = null) {
  await loadLibrary(table)
  const e = state.template.id ? getEntry(state.template.id) : null
  if (e) savedCanon.value = canon(e.template)
  else if (state.template.id) { state.template.id = null; if (state.template.scope !== 'file') state.template.scope = null }
}

// Loads a template into the editor (undoable)
export function openTemplate(tpl, { asNew = false } = {}) {
  checkpoint()
  state.template = normalizeTemplate(JSON.parse(JSON.stringify(tpl)))
  state.ui.selected = []
  savedCanon.value = asNew ? null : canon(state.template)
  checkpoint()
}

export async function saveCurrent() {
  if (!canSaveInPlace.value) return false
  const e = await saveToLibrary(state.template, state.template.scope)
  savedCanon.value = canon(e.template)
  persist(JSON.stringify(state.template))
  toast(t('Template “{name}” saved', { name: state.template.name }))
  return true
}

export async function saveAs(name, scope, groupId = null) {
  state.template.name = name
  state.template.id = null
  const e = await saveToLibrary(state.template, scope, groupId)
  state.template.id = e.id
  state.template.scope = scope
  savedCanon.value = canon(e.template)
  checkpoint()
  toast(t('Template “{name}” saved', { name }))
}

export { library }
