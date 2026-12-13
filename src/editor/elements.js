// Element actions of the editor: add a field or an image, delete, duplicate, move, align, distribute, order.
import { state } from './state.js'
import { selectedEls, bbox } from './selection.js'
import { elementFromField, baseElement, uid, isFieldKey } from '../lib/template.js'
import { apiMode } from '../lib/api.js'
import { selection } from '../lib/selection.js'
import { fieldDefinition } from '../lib/catalog.js'
import { round, clamp } from '../lib/units.js'
import { t } from '../lib/i18n.js'

export function addField(key, cx, cy) {
  const label = state.template.label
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
  el.w = Math.min(el.w, Math.max(1, label.width - 2 * label.safety))
  el.h = Math.min(el.h, Math.max(0.5, label.height - 2 * label.safety))
  if (el.type === 'qr') el.w = el.h = Math.min(el.w, el.h)
  const px = cx ?? label.width / 2
  const py = cy ?? label.height / 2
  let x = px - el.w / 2
  let y = py - el.h / 2
  if (state.ui.grid.snap) {
    const s = state.ui.grid.step
    x = Math.round(x / s) * s
    y = Math.round(y / s) * s
  }
  el.x = round(clamp(x, 0, Math.max(0, label.width - el.w)))
  el.y = round(clamp(y, 0, Math.max(0, label.height - el.h)))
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
  const label = state.template.label
  const el = baseElement('image')
  const maxW = Math.max(1, label.width - 2 * label.safety)
  const maxH = Math.max(1, label.height - 2 * label.safety)
  const ratio = img.width && img.height ? img.width / img.height : 1
  let w = Math.min(25, maxW)
  let h = w / ratio
  if (h > maxH) { h = maxH; w = h * ratio }
  Object.assign(el, { imageId: id, fileName: img.name, fit: 'contain', w: round(w), h: round(h) })
  el.style.padding = 0
  const px = cx ?? label.width / 2
  const py = cy ?? label.height / 2
  el.x = round(clamp(px - w / 2, 0, Math.max(0, label.width - w)))
  el.y = round(clamp(py - h / 2, 0, Math.max(0, label.height - h)))
  state.template.elements.push(el)
  state.ui.selected = [el.id]
  return el
}

/**
 * Changes the rendering of a data element (text, barcode, QR code), with the settings that suit the new
 * rendering: monospaced centred text for a barcode, and a QR code square.
 */
export function setElementType(e, type) {
  if (e.type === type) return
  if (type === 'barcode') {
    Object.assign(e.style, { font: 'plex-mono', size: Math.min(e.style.size, 6), align: 'center', padding: 0 })
    e.h = Math.max(e.h, 8)
  }
  if (type === 'qr') {
    const s = Math.max(8, Math.min(e.w, e.h, 20))
    e.w = s
    e.h = s
    e.style.padding = 0
  }
  if (type === 'text' && e.source === null) e.source = 'free'
  e.type = type
}

/* ---------- Selection ---------- */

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
  const label = state.template.label
  const box = els.length > 1 ? bbox(els) : { x: 0, y: 0, w: label.width, h: label.height }
  for (const e of els) {
    if (mode === 'left') e.x = box.x
    if (mode === 'hcenter') e.x = box.x + (box.w - e.w) / 2
    if (mode === 'right') e.x = box.x + box.w - e.w
    if (mode === 'top') e.y = box.y
    if (mode === 'vcenter') e.y = box.y + (box.h - e.h) / 2
    if (mode === 'bottom') e.y = box.y + box.h - e.h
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

export function setLabelSize(w, h) {
  const label = state.template.label
  label.width = round(w)
  label.height = round(h)
}
