// Example templates of the demo, seeded into the library on first use (fictitious fields, in French). The plugin
// build replaces this module by examples.greffon.js (vite.config.js): the plugin library is on the server.
import { normalizeTemplate, elementFromField, baseElement, textEl, DEFAULT_LABEL, DEFAULT_SHEET } from '../lib/template.js'

const sheet = (o) => ({ ...JSON.parse(JSON.stringify(DEFAULT_SHEET)), ...o })

function code(type, source, x, y, w, h, extra = {}) {
  const el = elementFromField(type)
  return Object.assign(el, { source, x, y, w, h }, extra)
}

function free(text, x, y, w, h, style = {}) {
  return textEl('free', x, y, w, h, style, { text })
}

// Container label of the demonstration, 70 × 37 mm (fictional archaeology fields)
function containerTemplate() {
  const bar = elementFromField('barcode')
  Object.assign(bar, { x: 2, y: 25.5, w: 46, h: 9.5 })
  const qr = elementFromField('qr')
  Object.assign(qr, { x: 53, y: 2, w: 15, h: 15 })
  const line = elementFromField('line')
  Object.assign(line, { x: 2, y: 17.6, w: 66, h: 0.8 })
  line.shape.strokeWidth = 0.25
  return normalizeTemplate({
    version: 1,
    table: 'ca_objects',
    name: 'Contenant 70 × 37',
    label: { ...DEFAULT_LABEL },
    elements: [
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
    ],
    sheet: sheet({}),
  })
}

function bagTemplate() {
  return normalizeTemplate({
    name: 'Sachet 21 × 38',
    label: { ...DEFAULT_LABEL, width: 21, height: 38, safety: 1 },
    elements: [
      textEl('op_code_oa', 1, 1, 19, 3.2, { size: 6.5, weight: 700, align: 'center', fit: 'shrinkLine' }, { prefix: 'OA ' }),
      textEl('mo_ue', 1, 4.3, 19, 3, { size: 6, align: 'center', fit: 'shrinkLine' }),
      code('qr', 'mo_inventaire', 2.5, 7.8, 16, 16),
      textEl('mo_inventaire', 1, 24.4, 19, 3, { size: 4.5, font: 'plex-mono', align: 'center', fit: 'shrinkLine' }),
      textEl('mo_categorie', 1, 27.8, 19, 3.6, { size: 5.5, weight: 700, align: 'center', fit: 'shrinkLine' }),
      textEl('mo_datation', 1, 31.6, 19, 5.4, { size: 4.5, align: 'center', valign: 'top', fit: 'shrink', lineHeight: 1.1 }),
    ],
    sheet: sheet({ margins: { top: 15.5, bottom: 15.5, left: 0, right: 0 } }),
  })
}

function shelfTemplate() {
  return normalizeTemplate({
    name: 'MED · Emplacement de palette 99,1 × 38,1',
    label: { ...DEFAULT_LABEL, width: 99.1, height: 38.1, safety: 2 },
    elements: [
      textEl('lo_centre', 3, 2.5, 62, 4.5, { size: 7.5, weight: 600, uppercase: true, letterSpacing: 0.8, color: '#3a4049' }),
      textEl('lo_emplacement', 3, 7.5, 63, 16, { size: 20, weight: 800, fit: 'shrink', lineHeight: 1.05 }),
      code('barcode', 'lo_emplacement', 3, 25.5, 62, 10),
      code('qr', 'lo_emplacement', 70, 3, 26, 26),
      free('Mettre à jour la fiche en cas de déplacement', 68, 30, 29, 6, { size: 4.5, italic: true, align: 'center', color: '#555555', lineHeight: 1.1 }),
    ],
    sheet: sheet({ margins: { top: 15.15, bottom: 15.15, left: 4.65, right: 4.65 }, gap: { h: 2.5, v: 0 } }),
  })
}

function palletTemplate() {
  const band = baseElement('rect')
  Object.assign(band, { x: 0, y: 0, w: 105, h: 23 })
  Object.assign(band.shape, { fill: '#1b1f24', strokeWidth: 0 })
  const line = elementFromField('line')
  Object.assign(line, { x: 6, y: 43, w: 93, h: 1 })
  line.shape.strokeWidth = 0.3
  const white = { color: '#ffffff' }
  return normalizeTemplate({
    name: 'MED · Palette A6 105 × 148',
    label: { ...DEFAULT_LABEL, width: 105, height: 148, safety: 4 },
    elements: [
      band,
      free('PALETTE · MOBILIER ARCHÉOLOGIQUE', 6, 4, 93, 5, { ...white, size: 7.5, weight: 600, letterSpacing: 1 }),
      textEl('op_nom', 6, 10, 93, 9, { ...white, size: 18, weight: 700, fit: 'shrinkLine' }),
      textEl('op_commune', 6, 26, 68, 6, { size: 12, fit: 'shrinkLine' }),
      textEl('op_dept', 74, 26, 25, 6, { size: 12, align: 'right' }, { prefix: 'Dép. ' }),
      textEl('op_code_oa', 6, 34, 45, 7, { size: 14, weight: 700 }, { prefix: 'OA ' }),
      textEl('op_code_inrap', 54, 34, 45, 7, { size: 14, weight: 700, align: 'right' }),
      line,
      textEl('op_type', 6, 46, 93, 5, { size: 9 }, { prefix: 'Intervention : ' }),
      textEl('op_responsable', 6, 51.5, 93, 5, { size: 9 }, { prefix: 'Responsable : ' }),
      textEl('op_annee', 6, 57, 45, 5, { size: 9 }, { prefix: 'Année : ' }),
      textEl('ct_type', 6, 65, 56, 6, { size: 10, font: 'plex-mono', fit: 'shrinkLine' }),
      textEl('ct_poids', 6, 72, 50, 5, { size: 9 }, { prefix: 'Poids : ' }),
      textEl('ct_numero', 58, 62, 41, 16, { size: 40, weight: 800, align: 'right', fit: 'shrinkLine' }),
      code('qr', 'ct_id', 6, 83, 38, 38),
      textEl('lo_centre', 48, 85, 51, 6, { size: 11, weight: 700, fit: 'shrinkLine' }),
      textEl('lo_emplacement', 48, 92, 51, 6, { size: 10 }),
      textEl('mo_categorie', 48, 100, 51, 11, { size: 9, valign: 'top' }, { prefix: 'Contenu : ' }),
      code('barcode', 'ct_id', 6, 126, 93, 17, { style: { ...elementFromField('barcode').style, size: 8 } }),
    ],
    sheet: sheet({ allowPaperChange: true }),
  })
}

// Library spaces of the examples, in order; then a personal example
const SEED_SCOPES = ['national', 'national', 'region', 'region']

/** Templates of a new demo library: [{ template, scope }]. */
export function demoLibrarySeed() {
  const ex = [containerTemplate(), bagTemplate(), shelfTemplate(), palletTemplate()]
  const seed = ex.map((template, i) => ({ template, scope: SEED_SCOPES[i] || 'national' }))
  // one personal example, adapted from the national container label
  const mine = JSON.parse(JSON.stringify(ex[0]))
  mine.name = 'Contenant 70 × 37 — sans QR code'
  mine.elements = mine.elements.filter((e) => e.type !== 'qr')
  const nom = mine.elements.find((e) => e.source === 'op_nom')
  if (nom) nom.w = 66
  seed.push({ template: mine, scope: 'personal' })
  return seed
}

/**
 * Example template of a demo library entry replaced since it was seeded (same id), or null.
 * 09/12/2026: « Emplacement de tablette » becomes « Emplacement de palette » (MED vocabulary).
 */
export function migrateDemoTemplate(entry) {
  if (!String(entry.name || '').startsWith('MED · Emplacement de tablette')) return null
  const shelf = shelfTemplate()
  shelf.id = entry.id
  return shelf
}
