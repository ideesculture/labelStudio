// Client-side PDF generation (jsPDF, bundled). The sheets are first rendered off
// screen with the same Vue components as the preview; the resulting DOM layout
// (positions, line breaks, auto-fitted font sizes) is then transcribed into PDF
// vector drawing operations, at the exact paper size in millimetres.
import { createApp, h, nextTick } from 'vue'
import LabelRender from '../components/LabelRender.vue'
import { computeLayout, paginate } from './sheet.js'

const PX = 96 / 25.4 // CSS px per mm

/* ---------- Helpers ---------- */

function parseColor(c) {
  const m = /rgba?\(([^)]+)\)/.exec(c || '')
  if (!m) return null
  const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
  const a = p.length > 3 ? p[3] : 1
  if (a <= 0.01) return null
  // flatten alpha on white (labels are printed on white stock)
  return p.slice(0, 3).map((v) => Math.round(v * a + 255 * (1 - a)))
}

function fontFor(cs) {
  const f = cs.fontFamily.toLowerCase()
  const family = /mono|courier|cousine/.test(f) ? 'courier' : /times|tinos|serif/.test(f) && !/sans/.test(f) ? 'times' : 'helvetica'
  const bold = parseInt(cs.fontWeight, 10) >= 600
  const italic = cs.fontStyle === 'italic' || cs.fontStyle === 'oblique'
  const style = bold && italic ? 'bolditalic' : bold ? 'bold' : italic ? 'italic' : 'normal'
  // share of the glyph box above the baseline (ascent / (ascent + descent))
  const asc = family === 'courier' ? 0.76 : 0.8
  return { family, style, asc }
}

function dashFor(style, w) {
  if (style === 'dashed') return [w * 3, w * 2]
  if (style === 'dotted') return [w, w]
  return []
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/* ---------- DOM -> PDF ---------- */

class PageWriter {
  constructor(doc, pageEl) {
    this.doc = doc
    this.o = pageEl.getBoundingClientRect()
  }

  mm(r) {
    return { x: (r.left - this.o.left) / PX, y: (r.top - this.o.top) / PX, w: r.width / PX, h: r.height / PX }
  }

  box(el, { fill = true, stroke = true } = {}) {
    const { doc } = this
    const cs = getComputedStyle(el)
    const r = this.mm(el.getBoundingClientRect())
    const rad = Math.min(parseFloat(cs.borderTopLeftRadius) / PX || 0, r.w / 2, r.h / 2)
    const bg = fill ? parseColor(cs.backgroundColor) : null
    if (bg) {
      doc.setFillColor(...bg)
      if (rad > 0) doc.roundedRect(r.x, r.y, r.w, r.h, rad, rad, 'F')
      else doc.rect(r.x, r.y, r.w, r.h, 'F')
    }
    const bw = parseFloat(cs.borderTopWidth) / PX
    const bc = parseColor(cs.borderTopColor)
    if (stroke && bw > 0 && bc && cs.borderTopStyle !== 'none') {
      doc.setDrawColor(...bc)
      doc.setLineWidth(bw)
      doc.setLineDashPattern(dashFor(cs.borderTopStyle, bw), 0)
      const i = bw / 2
      const rr = Math.max(0, rad - i)
      if (rr > 0) doc.roundedRect(r.x + i, r.y + i, r.w - bw, r.h - bw, rr, rr, 'S')
      else doc.rect(r.x + i, r.y + i, r.w - bw, r.h - bw, 'S')
      doc.setLineDashPattern([], 0)
    }
    return { r, rad }
  }

  clip(r, rad) {
    const { doc } = this
    doc.saveGraphicsState()
    if (rad > 0) doc.roundedRect(r.x, r.y, r.w, r.h, rad, rad, null)
    else doc.rect(r.x, r.y, r.w, r.h, null)
    doc.clip()
    doc.discardPath()
  }

  svg(svg) {
    const { doc } = this
    const path = svg.querySelector('path')
    if (!path) return
    const r = this.mm(svg.getBoundingClientRect())
    const [, , vw, vh] = svg.getAttribute('viewBox').split(/\s+/).map(Number)
    let sx = r.w / vw
    let sy = r.h / vh
    let ox = r.x
    let oy = r.y
    if ((svg.getAttribute('preserveAspectRatio') || '').startsWith('xMidYMid')) {
      const s = Math.min(sx, sy)
      ox += (r.w - vw * s) / 2
      oy += (r.h - vh * s) / 2
      sx = sy = s
    }
    const rects = []
    const re = /M([\d.]+) ([\d.]+)h([\d.]+)v([\d.]+)h-[\d.]+z/g
    let m
    const d = path.getAttribute('d')
    while ((m = re.exec(d))) rects.push({ x: +m[1], y: +m[2], w: +m[3], h: +m[4] })
    // merge horizontal runs (fewer operations, no hairline seams between modules)
    rects.sort((a, b) => a.y - b.y || a.x - b.x)
    const merged = []
    for (const q of rects) {
      const p = merged[merged.length - 1]
      if (p && p.y === q.y && p.h === q.h && Math.abs(p.x + p.w - q.x) < 1e-6) p.w += q.w
      else merged.push({ ...q })
    }
    const fill = parseColor(getComputedStyle(path).fill) || [0, 0, 0]
    doc.setFillColor(...fill)
    for (const q of merged) doc.rect(ox + q.x * sx, oy + q.y * sy, q.w * sx, q.h * sy, 'F')
  }

  line(ln) {
    const { doc } = this
    const cs = getComputedStyle(ln)
    const r = this.mm(ln.getBoundingClientRect())
    const horiz = parseFloat(cs.borderTopWidth) > 0
    const w = parseFloat(horiz ? cs.borderTopWidth : cs.borderLeftWidth) / PX
    const color = parseColor(horiz ? cs.borderTopColor : cs.borderLeftColor)
    if (!w || !color) return
    doc.setDrawColor(...color)
    doc.setLineWidth(w)
    doc.setLineDashPattern(dashFor(horiz ? cs.borderTopStyle : cs.borderLeftStyle, w), 0)
    if (horiz) doc.line(r.x, r.y + w / 2, r.x + r.w, r.y + w / 2)
    else doc.line(r.x + w / 2, r.y, r.x + w / 2, r.y + r.h)
    doc.setLineDashPattern([], 0)
  }

  image(img) {
    if (!img.naturalWidth) return
    const r = this.mm(img.getBoundingClientRect())
    const fit = getComputedStyle(img).objectFit
    const nw = img.naturalWidth
    const nh = img.naturalHeight
    if (fit === 'fill') {
      this.doc.addImage(img.src, 'JPEG', r.x, r.y, r.w, r.h)
      return
    }
    const s = fit === 'cover' ? Math.max(r.w / nw, r.h / nh) : Math.min(r.w / nw, r.h / nh)
    const w = nw * s
    const h2 = nh * s
    if (fit === 'cover') {
      // crop the source to the visible part
      const cw = Math.round((r.w / s))
      const ch = Math.round((r.h / s))
      const c = document.createElement('canvas')
      c.width = cw
      c.height = ch
      c.getContext('2d').drawImage(img, (nw - cw) / 2, (nh - ch) / 2, cw, ch, 0, 0, cw, ch)
      this.doc.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', r.x, r.y, r.w, r.h)
      return
    }
    this.doc.addImage(img.src, 'JPEG', r.x + (r.w - w) / 2, r.y + (r.h - h2) / 2, w, h2)
  }

  text(node, clipRect) {
    const { doc } = this
    const parent = node.parentElement
    const cs = getComputedStyle(parent)
    const color = parseColor(cs.color)
    if (!color) return
    const upper = cs.textTransform === 'uppercase'
    const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) / PX || 0
    const f = fontFor(cs)
    const range = document.createRange()
    const data = node.data
    const lines = []
    let cur = null
    for (let i = 0; i < data.length; i++) {
      range.setStart(node, i)
      range.setEnd(node, i + 1)
      const b = range.getBoundingClientRect()
      if (!b.width && !b.height) continue
      const r = this.mm(b)
      if (r.x + r.w > clipRect.x + clipRect.w + 0.2 || r.x < clipRect.x - 0.2
        || r.y > clipRect.y + clipRect.h || r.y + r.h < clipRect.y) continue
      if (!cur || Math.abs(r.y - cur.y) > r.h * 0.5) {
        cur = { y: r.y, h: r.h, chars: [] }
        lines.push(cur)
      }
      cur.chars.push({ ch: upper ? data[i].toUpperCase() : data[i], r })
    }
    doc.setFont(f.family, f.style)
    doc.setFontSize(parseFloat(cs.fontSize) * 0.75)
    doc.setTextColor(...color)
    for (const ln of lines) {
      while (ln.chars.length && /\s/.test(ln.chars[ln.chars.length - 1].ch)) ln.chars.pop()
      if (!ln.chars.length) continue
      const txt = ln.chars.map((c) => c.ch).join('').replace(/[\n\r\t]/g, ' ')
      const first = ln.chars[0].r
      const last = ln.chars[ln.chars.length - 1].r
      const width = last.x + last.w - first.x
      const natural = doc.getTextWidth(txt) + ls * (txt.length - 1)
      const hs = natural > 0 ? Math.min(1.4, Math.max(0.6, width / natural)) : 1
      const base = ln.y + ln.h * f.asc
      doc.text(txt, first.x, base, { charSpace: ls, horizontalScale: hs, baseline: 'alphabetic' })
    }
  }

  element(el) {
    const isRect = el.classList.contains('t-rect')
    const { r, rad } = this.box(el)
    if (isRect) return
    this.clip(r, rad)
    const svg = el.querySelector(':scope > svg')
    if (svg) this.svg(svg)
    const ln = el.querySelector(':scope > .ln')
    if (ln) this.line(ln)
    const img = el.querySelector(':scope > img')
    if (img) this.image(img)
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.data.trim() && !n.parentElement.closest('svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    })
    let n
    while ((n = walker.nextNode())) this.text(n, r)
    this.doc.restoreGraphicsState()
  }

  label(lbl) {
    const { r, rad } = this.box(lbl, { stroke: false })
    this.clip(r, rad)
    for (const el of lbl.querySelectorAll(':scope > .el')) this.element(el)
    this.doc.restoreGraphicsState()
    const cut = lbl.querySelector(':scope > .cut')
    if (cut) this.box(cut, { fill: false })
  }

  page(pageEl) {
    for (const lbl of pageEl.querySelectorAll('.lbl')) this.label(lbl)
  }
}

/* ---------- Public API ---------- */

export function pdfFileName(name) {
  const slug = (name || 'modele').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
  const d = new Date()
  const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return `etiquettes_${slug || 'modele'}_${day}.pdf`
}

// Builds the PDF and starts the download. Returns { pages, labels, fileName }.
export async function generatePdf({ template, sheet, records, fileName, mode = 'filled', download = true }) {
  const S = sheet || template.sheet
  const layout = computeLayout(S, template.label)
  const pages = paginate(layout, S, records)
  const P = layout.paper
  const host = document.createElement('div')
  host.style.cssText = 'position:fixed;left:-100000px;top:0;pointer-events:none;background:#fff;'
  document.body.appendChild(host)
  const app = createApp({
    render: () => h('div', pages.map((pg) => h('div', {
      class: 'pdf-page',
      style: { position: 'relative', width: P.w + 'mm', height: P.h + 'mm', overflow: 'hidden', marginBottom: '10mm' },
    }, pg.cells.filter((c) => c.rec !== null).map((c) => h('div', {
      style: { position: 'absolute', left: c.x + 'mm', top: c.y + 'mm' },
    }, [h(LabelRender, {
      label: template.label, elements: template.elements, images: template.images,
      record: records[c.rec], mode, cut: template.label.showCut,
    })]))))),
  })
  try {
    app.mount(host)
    await nextTick()
    try { await document.fonts?.ready } catch { /* ignore */ }
    await Promise.all([...host.querySelectorAll('img')].map((i) => (i.decode ? i.decode().catch(() => {}) : null)))
    await sleep(200) // auto-fit pass
    const { jsPDF } = await import('jspdf')
    const orientation = P.w > P.h ? 'landscape' : 'portrait'
    const doc = new jsPDF({ unit: 'mm', format: [P.w, P.h], orientation, compress: true })
    doc.setProperties({ title: template.name, creator: "Studio d'étiquettes" })
    host.querySelectorAll('.pdf-page').forEach((pageEl, i) => {
      if (i) doc.addPage([P.w, P.h], orientation)
      new PageWriter(doc, pageEl).page(pageEl)
    })
    const name = fileName || pdfFileName(template.name)
    if (download) doc.save(name)
    return { pages: pages.length, labels: pages.reduce((a, p) => a + p.count, 0), fileName: name, doc }
  } finally {
    app.unmount()
    host.remove()
  }
}
