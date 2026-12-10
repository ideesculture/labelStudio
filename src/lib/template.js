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
    id: uid(), type, source: null, text: '', prefix: '', suffix: '', name: '',
    x: 0, y: 0, w: 20, h: 5, rotation: 0, locked: false, hidden: false,
    style: { ...DEFAULT_STYLE },
    code: { showText: true, symbology: 'code128', ecc: 'M' },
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

// fields : définitions de champs du modèle (libellés réels) ; sans elles, libellés de la démonstration
export function elementName(el, fields = null) {
  if (el.name) return el.name
  if (el.type === 'line') return 'Ligne'
  if (el.type === 'image') return `Image · ${el.fileName || 'sans nom'}`
  if (el.type === 'rect') return 'Rectangle'
  const src = el.source === 'free' ? (el.text || 'Texte libre').slice(0, 24) : ((fields && fields[el.source] && fields[el.source].label) || fieldLabel(el.source))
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

// Portées : celles de l'API (CONTRAT.md § c) et celles des onglets de l'interface
const SCOPE_FROM_V2 = { global: 'national', group: 'region', user: 'personal' }
const SCOPE_TO_V2 = { national: 'global', region: 'group', personal: 'user', file: 'user' }
export const scopeToV2 = (s) => SCOPE_TO_V2[s] || 'user'
export const scopeFromV2 = (s) => SCOPE_FROM_V2[s] || 'personal'

const FIELD_KEY = /^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/
const SPECIAL = ['free', 'today', 'input']
/** Clé de champ valable au sens du schéma (ca_… ou t_…). */
export const isFieldKey = (k) => typeof k === 'string' && FIELD_KEY.test(k)
/** Clé du catalogue de démonstration (op_*, ct_*, mo_*, lo_*), inconnue de toute table. */
export const isDemoKey = (k) => typeof k === 'string' && !!FIELD_MAP[k] && !SPECIAL.includes(k) && !isFieldKey(k)

// Fills missing properties so older or hand-edited JSON files stay usable.
// Lit la version 1 (maquette) et la version 2 (CONTRAT.md § d) ; l'objet rendu garde, pour l'interface,
// id (bibliothèque) et scope (onglet : national, region, personal, file), plus les propriétés de la version 2.
export function normalizeTemplate(raw) {
  if (!raw || typeof raw !== 'object' || !raw.label) throw new Error('Modèle invalide')
  const v2 = raw.schemaVersion === 2
  const s = raw.sheet || {}
  const fields = raw.fields && typeof raw.fields === 'object' && !Array.isArray(raw.fields) ? { ...raw.fields } : {}
  const elements = (raw.elements || []).map(mergeEl)
  // Un fichier de version 2 produit par la démonstration désigne ses champs par t_<clé> : on retrouve la clé
  for (const el of elements) {
    if (typeof el.source === 'string' && el.source.startsWith('t_') && isDemoKey(el.source.slice(2)) && fields[el.source]?.demo !== false) {
      if (!fields[el.source] || fields[el.source].template === 'demo:' + el.source.slice(2)) {
        delete fields[el.source]
        el.source = el.source.slice(2)
      }
    }
    if (![0, 90, 180, 270].includes(el.rotation)) el.rotation = 0
  }
  return {
    schemaVersion: 2,
    id: v2 ? null : raw.id || null, // library id (null = not saved yet)
    scope: v2 ? (raw.scope ? scopeFromV2(raw.scope) : null) : raw.scope || null, // national | region | personal | file | null
    group: raw.group || null,
    name: raw.name || 'Modèle sans nom',
    description: raw.description || '',
    table: raw.table || '',
    types: Array.isArray(raw.types) ? raw.types.filter((t) => typeof t === 'string') : [],
    fields,
    label: { ...DEFAULT_LABEL, ...raw.label },
    elements,
    // Embedded JPEG images (logos…), referenced by image elements through imageId
    images: Array.isArray(raw.images) ? raw.images.filter((i) => i && i.id && i.src) : [],
    sheet: {
      ...DEFAULT_SHEET, ...s,
      custom: { ...DEFAULT_SHEET.custom, ...(s.custom || {}) },
      margins: { ...DEFAULT_SHEET.margins, ...(s.margins || {}) },
      gap: { ...DEFAULT_SHEET.gap, ...(s.gap || {}) },
    },
    origin: raw.origin || null,
  }
}

/** Champs du modèle (sources) qui ne sont ni des sources spéciales ni décrits dans fields. */
export function unknownFields(t) {
  const out = new Set()
  for (const el of t.elements || []) {
    if (!el.source || SPECIAL.includes(el.source)) continue
    if (!t.fields?.[el.source]) out.add(el.source)
  }
  return [...out]
}

/**
 * JSON de version 2 (modele.schema.json) : export de fichier et corps de TemplateSave.
 * Les clés de démonstration deviennent t_<clé>, avec une définition marquée « demo: » que le serveur refuse :
 * l'éditeur les signale comme champs inconnus.
 */
export function toSchemaV2(t) {
  const fields = {}
  const elements = (t.elements || []).map((el) => {
    const e = JSON.parse(JSON.stringify(el))
    for (const k of Object.keys(e)) if (!['id', 'type', 'name', 'source', 'text', 'prefix', 'suffix', 'x', 'y', 'w', 'h', 'rotation', 'locked', 'hidden', 'style', 'code', 'shape', 'imageId', 'fit'].includes(k)) delete e[k]
    if (e.type === 'line' || e.type === 'rect' || e.type === 'image') e.source = null
    if (isDemoKey(e.source)) {
      const key = 't_' + e.source
      fields[key] = { label: fieldLabel(e.source), group: 'Démonstration', kind: 'template', template: 'demo:' + e.source }
      e.source = key
    } else if (e.source && !SPECIAL.includes(e.source) && t.fields?.[e.source]) {
      fields[e.source] = t.fields[e.source]
    }
    return e
  })
  return {
    schemaVersion: 2,
    name: t.name || 'Modèle sans nom',
    description: t.description || '',
    table: t.table || '',
    types: t.types || [],
    scope: scopeToV2(t.scope),
    group: t.group || null,
    label: { ...t.label },
    sheet: { ...JSON.parse(JSON.stringify(t.sheet)), records: null, start: 0 },
    fields,
    elements,
    images: (t.images || []).map((i) => ({ ...i })),
    origin: t.origin || null,
  }
}

export function textEl(source, x, y, w, h, style = {}, extra = {}) {
  const el = baseElement('text')
  return { ...el, source, x, y, w, h, style: { ...el.style, ...style }, ...extra }
}

// Demonstration keys of the generic default label (fictional catalogue, data/catalog.js)
const DEMO_DEFAULT_KEYS = { idno: 'ct_id', label: 'op_nom', people: 'op_responsable', place: 'lo_emplacement' }

// Generic default label, 70 × 37 mm (3 × 8 per A4 sheet): record number, label, related people,
// and the storage location path on a dark band along the bottom edge (inside the safety margin). `keys` gives the field key of
// each part (a missing key leaves the part out), `fields` their definitions (plugin mode, D4).
export function createDefaultTemplate({ table = 'ca_objects', keys = DEMO_DEFAULT_KEYS, fields = {} } = {}) {
  const els = []
  if (keys.idno) els.push(textEl(keys.idno, 2, 2, 66, 7, { size: 14, weight: 800, fit: 'shrinkLine' }))
  if (keys.label) els.push(textEl(keys.label, 2, 9.5, 66, 7.5, { size: 8, weight: 600, valign: 'top', fit: 'shrink', lineHeight: 1.1 }))
  if (keys.people) els.push(textEl(keys.people, 2, 17.5, 66, 9.5, { size: 6.5, valign: 'top', fit: 'shrink', color: '#333333', lineHeight: 1.15 }))
  const band = baseElement('rect')
  Object.assign(band, { name: 'Fond', x: 2, y: 27.5, w: 66, h: 7.5 })
  Object.assign(band.shape, { fill: '#1b1f24', strokeWidth: 0 })
  els.push(band)
  if (keys.place) els.push(textEl(keys.place, 3, 27.5, 64, 7.5, { size: 6.5, weight: 600, color: '#ffffff', fit: 'shrink', lineHeight: 1.1 }))
  return normalizeTemplate({
    version: 1,
    table,
    name: 'Etiquette 70 x 37',
    label: { ...DEFAULT_LABEL },
    fields,
    elements: els,
    sheet: JSON.parse(JSON.stringify(DEFAULT_SHEET)),
  })
}

export const roundRect = (el) => {
  el.x = round(el.x); el.y = round(el.y); el.w = round(el.w); el.h = round(el.h)
}
