import { FIELD_MAP, fieldLabel } from '../data/catalog.js'
import { round } from './units.js'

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
    id: uid(), type, source: null, text: '', prefix: '', name: '',
    x: 0, y: 0, w: 20, h: 5, locked: false, hidden: false,
    style: { ...DEFAULT_STYLE },
    code: { showText: true },
    shape: { ...DEFAULT_SHAPE },
  }
}

// Creates an element from a palette field key
export function elementFromField(key) {
  const f = FIELD_MAP[key]
  const kind = f?.kind || 'text'
  let el
  switch (kind) {
    case 'barcode':
      el = baseElement('barcode')
      Object.assign(el, { source: 'ct_id', w: 44, h: 11 })
      el.style.size = 5.5
      el.style.font = 'plex-mono'
      el.style.align = 'center'
      el.style.padding = 0
      break
    case 'qr':
      el = baseElement('qr')
      Object.assign(el, { source: 'ct_id', w: 14, h: 14 })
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
      Object.assign(el, { source: 'free', text: 'Texte libre', w: 26, h: 5 })
      break
    default:
      el = baseElement('text')
      Object.assign(el, { source: key, w: key === 'mo_description' ? 40 : 30, h: key === 'mo_description' ? 10 : 5 })
  }
  return el
}

export function elementName(el) {
  if (el.name) return el.name
  if (el.type === 'line') return 'Ligne'
  if (el.type === 'image') return `Image · ${el.fileName || 'sans nom'}`
  if (el.type === 'rect') return 'Rectangle'
  const src = el.source === 'free' ? (el.text || 'Texte libre').slice(0, 24) : fieldLabel(el.source)
  if (el.type === 'barcode') return `Code-barres · ${src}`
  if (el.type === 'qr') return `QR · ${src}`
  return src
}

function mergeEl(raw) {
  const el = baseElement(raw.type || 'text')
  return {
    ...el, ...raw,
    id: raw.id || el.id,
    style: { ...DEFAULT_STYLE, ...(raw.style || {}) },
    code: { ...el.code, ...(raw.code || {}) },
    shape: { ...DEFAULT_SHAPE, ...(raw.shape || {}) },
  }
}

// Fills missing properties so older or hand-edited JSON files stay usable
export function normalizeTemplate(raw) {
  if (!raw || typeof raw !== 'object' || !raw.label) throw new Error('Modèle invalide')
  const s = raw.sheet || {}
  return {
    version: 1,
    id: raw.id || null, // library id (null = not saved yet)
    scope: raw.scope || null, // national | region | personal | file | null (unsaved)
    name: raw.name || 'Modèle sans nom',
    label: { ...DEFAULT_LABEL, ...raw.label },
    elements: (raw.elements || []).map(mergeEl),
    // Embedded JPEG images (logos…), referenced by image elements through imageId
    images: Array.isArray(raw.images) ? raw.images.filter((i) => i && i.id && i.src) : [],
    sheet: {
      ...DEFAULT_SHEET, ...s,
      custom: { ...DEFAULT_SHEET.custom, ...(s.custom || {}) },
      margins: { ...DEFAULT_SHEET.margins, ...(s.margins || {}) },
      gap: { ...DEFAULT_SHEET.gap, ...(s.gap || {}) },
    },
  }
}

export function textEl(source, x, y, w, h, style = {}, extra = {}) {
  const el = baseElement('text')
  return { ...el, source, x, y, w, h, style: { ...el.style, ...style }, ...extra }
}

// Default container label, 70 × 37 mm (3 × 8 per A4 sheet)
export function createDefaultTemplate() {
  const bar = elementFromField('barcode')
  Object.assign(bar, { x: 2, y: 25.5, w: 46, h: 9.5 })
  const qr = elementFromField('qr')
  Object.assign(qr, { x: 53, y: 2, w: 15, h: 15 })
  const line = elementFromField('line')
  Object.assign(line, { x: 2, y: 17.6, w: 66, h: 0.8 })
  line.shape.strokeWidth = 0.25
  const els = [
    textEl('op_nom', 2, 2, 49, 4.6, { size: 9, weight: 700, fit: 'shrinkLine' }),
    textEl('op_commune', 2, 6.6, 34, 3.6, { size: 7, fit: 'nowrap' }),
    textEl('op_dept', 36, 6.6, 15, 3.6, { size: 7, align: 'right' }, { prefix: 'Dép. ' }),
    textEl('op_code_oa', 2, 11.2, 24, 4.4, { size: 8, weight: 700 }, { prefix: 'OA ' }),
    textEl('op_code_inrap', 26, 11.2, 25, 4.4, { size: 8, weight: 500, align: 'right' }),
    qr,
    line,
    textEl('ct_type', 2, 19.2, 46, 3.6, { size: 6.5, font: 'plex-mono', fit: 'nowrap' }),
    textEl('ct_numero', 49, 19, 19, 6.2, { size: 13, weight: 800, align: 'right', fit: 'shrinkLine' }),
    bar,
    textEl('lo_centre', 49, 26, 19, 9, { size: 5.5, align: 'right', valign: 'bottom', color: '#333333', lineHeight: 1.2 }),
  ]
  return normalizeTemplate({
    version: 1,
    name: 'Contenant 70 × 37',
    label: { ...DEFAULT_LABEL },
    elements: els,
    sheet: JSON.parse(JSON.stringify(DEFAULT_SHEET)),
  })
}

export const roundRect = (el) => {
  el.x = round(el.x); el.y = round(el.y); el.w = round(el.w); el.h = round(el.h)
}
