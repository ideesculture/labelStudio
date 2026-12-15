import { paletteField, fieldLabel } from './fields.js'
import { demoField, DEMO_CODE_SOURCE, DEMO_DEFAULT_KEYS } from '../data/demo.js'
import { t } from './i18n.js'

let seq = 0
export const uid = () => 'e' + Date.now().toString(36) + (seq++).toString(36)

export const DEFAULT_STYLE = {
  font: 'arial',
  size: 8,
  weight: 400,
  italic: false,
  color: '#000000',
  bg: '',
  padding: 0.3,
  align: 'left',
  valign: 'middle',
  fit: 'wrap', // wrap | nowrap | shrink | shrinkLine
  lineHeight: 1.15,
  letterSpacing: 0,
  uppercase: false,
  borderWidth: 0,
  borderColor: '#000000',
  radius: 0,
}

export const DEFAULT_SHAPE = { strokeWidth: 0.3, strokeColor: '#000000', dash: 'solid', fill: '' }

export const DEFAULT_LABEL = {
  width: 70, height: 37, radius: 0, bg: '#ffffff', showCut: true, safety: 2, showSafety: true,
}

export const DEFAULT_SHEET = {
  paper: 'A4',
  custom: { w: 210, h: 297 },
  orientation: 'portrait',
  margins: { top: 0.5, right: 0, bottom: 0.5, left: 0 },
  gap: { h: 0, v: 0 },
  force: false,
  cols: 3,
  rows: 8,
  copies: 1,
  fill: 'successive', // successive | page
  start: 0,
  records: null, // null = all records
  allowPaperChange: false, // lets the print screen offer another paper size
}

export function baseElement(type) {
  return {
    id: uid(), type, source: null, text: '', prefix: '', suffix: '', name: '',
    x: 0, y: 0, w: 20, h: 5, rotation: 0, locked: false, hidden: false,
    style: { ...DEFAULT_STYLE },
    code: { showText: true, symbology: 'code128', ecc: 'M' },
    shape: { ...DEFAULT_SHAPE },
  }
}

// Creates an element from a palette field key. Codes: source of the demo (plugin: set by the store)
export function elementFromField(key) {
  const f = paletteField(key)
  const kind = f?.kind || 'text'
  let el
  switch (kind) {
    case 'barcode':
      el = baseElement('barcode')
      Object.assign(el, { source: DEMO_CODE_SOURCE, w: 44, h: 11 })
      el.style.size = 5.5
      el.style.font = 'plex-mono'
      el.style.align = 'center'
      el.style.padding = 0
      break
    case 'qr':
      el = baseElement('qr')
      Object.assign(el, { source: DEMO_CODE_SOURCE, w: 14, h: 14 })
      el.style.padding = 0
      break
    case 'line':
      el = baseElement('line')
      Object.assign(el, { w: 30, h: 1 })
      break
    case 'rect':
      el = baseElement('rect')
      Object.assign(el, { w: 24, h: 12 })
      break
    case 'free':
      el = baseElement('text')
      Object.assign(el, { source: 'free', text: t('Free text'), w: 26, h: 5 })
      break
    default:
      el = baseElement('text')
      Object.assign(el, { source: key, w: f?.w ?? 30, h: f?.h ?? 5 })
  }
  return el
}

// fields: field definitions of the template (real labels); without them, labels of the demo
export function elementName(el, fields = null) {
  if (el.name) return el.name
  if (el.type === 'line') return t('Line')
  if (el.type === 'image') return el.fileName ? t('Image · {name}', { name: el.fileName }) : t('Image · untitled')
  if (el.type === 'rect') return t('Rectangle')
  const src = el.source === 'free' ? (el.text || t('Free text')).slice(0, 24) : ((fields && fields[el.source] && fields[el.source].label) || fieldLabel(el.source))
  if (el.type === 'barcode') return t('Barcode · {source}', { source: src })
  if (el.type === 'qr') return t('QR · {source}', { source: src })
  return src
}

// A number read from a file: a finite number, or a string in plain decimal notation ("12.5", "-3") as a
// hand-edited file may hold; anything else (missing, NaN, Infinity, "0x10", "1e3", "", other text, null) gives
// the default value
const DECIMAL = /^-?\d+(\.\d+)?$/
const finiteOr = (v, def) => {
  const n = typeof v === 'string' && DECIMAL.test(v.trim()) ? Number(v) : v
  return typeof n === 'number' && Number.isFinite(n) ? n : def
}
// Copy of obj where every property that is a number in defaults is a finite number
function withNumbers(obj, defaults) {
  const out = { ...defaults, ...obj }
  for (const [k, def] of Object.entries(defaults)) if (typeof def === 'number') out[k] = finiteOr(obj[k], def)
  return out
}
// Sizes (label, element, image) must also be positive: 0 or less gives the default size
const positiveOr = (v, def) => {
  const n = finiteOr(v, def)
  return n > 0 ? n : def
}

function mergeEl(raw) {
  const el = baseElement(raw.type || 'text')
  // x and y may be negative or zero (element partly outside the label); width and height are positive
  const box = { x: finiteOr(raw.x, el.x), y: finiteOr(raw.y, el.y), w: positiveOr(raw.w, el.w), h: positiveOr(raw.h, el.h) }
  return {
    ...el, ...raw, ...box,
    id: raw.id || el.id,
    style: withNumbers(raw.style || {}, DEFAULT_STYLE),
    code: { ...el.code, ...(raw.code || {}) },
    shape: withNumbers(raw.shape || {}, DEFAULT_SHAPE),
  }
}

// Scopes of the API (CONTRAT.md § c), used as they are by the interface: global (whole database), group, user.
// The interface adds 'file': a template read from a file, outside the library, which the API does not know.
export const API_SCOPES = ['global', 'group', 'user']
const SCOPES_KNOWN = [...API_SCOPES, 'file']
// Scope names written up to 1.0.0-rc.18 in the editor draft, the demo library and the version 1 files of the
// first release: read only, never written again.
const LEGACY_SCOPES = { national: 'global', region: 'group', personal: 'user' }
/** Scope read from a stored or loaded template: an old name is converted; unknown or missing: null. */
export const readScope = (s) => LEGACY_SCOPES[s] || (SCOPES_KNOWN.includes(s) ? s : null)
/** Scope sent to the API or written in an exported file: 'file' and anything unknown become 'user'. */
export const apiScope = (s) => (API_SCOPES.includes(s) ? s : 'user')

const FIELD_KEY = /^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/
const SPECIAL = ['free', 'today', 'input']
/** Field key valid according to the schema (ca_… or t_…). */
export const isFieldKey = (k) => typeof k === 'string' && FIELD_KEY.test(k)
/** Key of the demo catalogue (op_*, ct_*, mo_*, lo_*), unknown to any table. */
export const isDemoKey = (k) => typeof k === 'string' && !!demoField(k) && !isFieldKey(k)

// Embedded image: its pixel size, optional, is kept only when it is a positive number
function imageFrom(raw) {
  const image = { ...raw }
  for (const k of ['width', 'height']) {
    if (!(k in image)) continue
    const n = positiveOr(image[k], null)
    if (n === null) delete image[k]
    else image[k] = n
  }
  return image
}

// Label format: numbers checked, width and height positive
function labelFrom(raw) {
  const label = withNumbers(raw, DEFAULT_LABEL)
  label.width = positiveOr(raw.width, DEFAULT_LABEL.width)
  label.height = positiveOr(raw.height, DEFAULT_LABEL.height)
  return label
}

// Fills missing properties so older or hand-edited JSON files stay usable: the numbers of the label, the sheet
// and the elements (position, size, style, stroke) are finite, otherwise replaced by their default value.
// Reads version 1 (mock-up) and version 2 (CONTRAT.md § d); the returned object keeps, for the interface,
// id (library) and scope (global, group, user, file; old names converted, see readScope), plus the version 2 properties.
/**
 * @param {any} raw
 * @returns {import('../types.js').Template}
 */
export function normalizeTemplate(raw) {
  if (!raw || typeof raw !== 'object' || !raw.label) throw new Error(t('Invalid template'))
  const v2 = raw.schemaVersion === 2
  const s = raw.sheet || {}
  const fields = raw.fields && typeof raw.fields === 'object' && !Array.isArray(raw.fields) ? { ...raw.fields } : {}
  const elements = (raw.elements || []).map(mergeEl)
  // A version 2 file produced by the demo names its fields t_<key>, defined by the marker “demo:<key>”: the key
  // is recovered (without a definition: only for a key of the demo catalogue)
  for (const el of elements) {
    if (typeof el.source === 'string' && el.source.startsWith('t_')) {
      const key = el.source.slice(2)
      const def = fields[el.source]
      if (def?.demo !== false && (def ? def.template === 'demo:' + key : isDemoKey(key))) {
        delete fields[el.source]
        el.source = key
      }
    }
    if (![0, 90, 180, 270].includes(el.rotation)) el.rotation = 0
  }
  return {
    schemaVersion: 2,
    // An object of the interface (schema version 2 too) keeps its library id and scope; a version 2 file has
    // no id and carries an API scope (global, group, user), which the interface uses as it is
    id: raw.id || null, // library id (null = not saved yet)
    // global | group | user | file | null; a version 2 file with an unknown scope is read as a user template
    scope: readScope(raw.scope) || (v2 && raw.scope ? 'user' : null),
    group: raw.group || null,
    name: raw.name || t('Untitled template'),
    description: raw.description || '',
    table: raw.table || '',
    types: Array.isArray(raw.types) ? raw.types.filter((x) => typeof x === 'string') : [],
    fields,
    label: labelFrom(raw.label),
    elements,
    // Embedded JPEG images (logos…), referenced by image elements through imageId
    images: Array.isArray(raw.images) ? raw.images.filter((i) => i && i.id && i.src).map(imageFrom) : [],
    sheet: {
      ...withNumbers(s, DEFAULT_SHEET),
      custom: withNumbers(s.custom || {}, DEFAULT_SHEET.custom),
      margins: withNumbers(s.margins || {}, DEFAULT_SHEET.margins),
      gap: withNumbers(s.gap || {}, DEFAULT_SHEET.gap),
    },
    origin: raw.origin || null,
  }
}

/** Fields of the template (sources) that are neither special sources nor described in fields. */
export function unknownFields(tpl) {
  const out = new Set()
  for (const el of tpl.elements || []) {
    if (!el.source || SPECIAL.includes(el.source)) continue
    if (!tpl.fields?.[el.source]) out.add(el.source)
  }
  return [...out]
}

/**
 * Version 2 JSON (modele.schema.json): file export and body of TemplateSave.
 * Demo keys become t_<key>, with a definition marked “demo:” that the server rejects:
 * the editor reports them as unknown fields.
 */
export function toSchemaV2(tpl) {
  const fields = {}
  const elements = (tpl.elements || []).map((el) => {
    const e = JSON.parse(JSON.stringify(el))
    for (const k of Object.keys(e)) if (!['id', 'type', 'name', 'source', 'text', 'prefix', 'suffix', 'x', 'y', 'w', 'h', 'rotation', 'locked', 'hidden', 'style', 'code', 'shape', 'imageId', 'fit'].includes(k)) delete e[k]
    if (e.type === 'line' || e.type === 'rect' || e.type === 'image') e.source = null
    if (isDemoKey(e.source)) {
      const key = 't_' + e.source
      fields[key] = { label: fieldLabel(e.source), group: 'Démonstration', kind: 'template', template: 'demo:' + e.source }
      e.source = key
    } else if (e.source && !SPECIAL.includes(e.source) && tpl.fields?.[e.source]) {
      fields[e.source] = tpl.fields[e.source]
    }
    return e
  })
  return {
    schemaVersion: 2,
    name: tpl.name || t('Untitled template'),
    description: tpl.description || '',
    table: tpl.table || '',
    types: tpl.types || [],
    scope: apiScope(tpl.scope),
    group: tpl.group || null,
    label: { ...tpl.label },
    sheet: { ...JSON.parse(JSON.stringify(tpl.sheet)), records: null, start: 0 },
    fields,
    elements,
    images: (tpl.images || []).map((i) => ({ ...i })),
    origin: tpl.origin || null,
  }
}

export function textEl(source, x, y, w, h, style = {}, extra = {}) {
  const el = baseElement('text')
  return { ...el, source, x, y, w, h, style: { ...el.style, ...style }, ...extra }
}

// Generic default label, 70 × 37 mm (3 × 8 per A4 sheet): record number, label, related people,
// and the storage location path on a dark band along the bottom edge (inside the safety margin). `keys` gives the field key of
// each part (a missing key leaves the part out; by default, the fields of the demo), `fields` their definitions
// (plugin mode, D4).
/**
 * @param {{ table?: string, keys?: { idno?: string|null, label?: string|null, people?: string|null, place?: string|null }, fields?: Record<string, object> }} [options]
 * @returns {import('../types.js').Template}
 */
export function createDefaultTemplate({ table = 'ca_objects', keys = DEMO_DEFAULT_KEYS, fields = {} } = {}) {
  const els = []
  if (keys.idno) els.push(textEl(keys.idno, 2, 2, 66, 7, { size: 14, weight: 800, fit: 'shrinkLine' }))
  if (keys.label) els.push(textEl(keys.label, 2, 9.5, 66, 7.5, { size: 8, weight: 600, valign: 'top', fit: 'shrink', lineHeight: 1.1 }))
  if (keys.people) els.push(textEl(keys.people, 2, 17.5, 66, 9.5, { size: 6.5, valign: 'top', fit: 'shrink', color: '#333333', lineHeight: 1.15 }))
  const band = baseElement('rect')
  Object.assign(band, { name: t('Background'), x: 2, y: 27.5, w: 66, h: 7.5 })
  Object.assign(band.shape, { fill: '#1b1f24', strokeWidth: 0 })
  els.push(band)
  if (keys.place) els.push(textEl(keys.place, 3, 27.5, 64, 7.5, { size: 6.5, weight: 600, color: '#ffffff', fit: 'shrink', lineHeight: 1.1 }))
  return normalizeTemplate({
    version: 1,
    table,
    name: t('Label 70 x 37'),
    label: { ...DEFAULT_LABEL },
    fields,
    elements: els,
    sheet: JSON.parse(JSON.stringify(DEFAULT_SHEET)),
  })
}
