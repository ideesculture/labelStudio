import { PAPERS } from '../data/presets.js'

export function paperSize(sheet) {
  const base = sheet.paper === 'custom'
    ? { w: sheet.custom.w, h: sheet.custom.h }
    : (PAPERS.find((p) => p.id === sheet.paper) || PAPERS[1])
  const short = Math.min(base.w, base.h)
  const long = Math.max(base.w, base.h)
  return sheet.orientation === 'landscape' ? { w: long, h: short } : { w: short, h: long }
}

const EPS = 0.01

function fitCount(avail, size, gap) {
  if (size <= 0 || avail <= 0) return 0
  return Math.max(0, Math.floor((avail + gap + EPS) / (size + gap)))
}

// Grid layout of labels on one sheet
export function computeLayout(sheet, label) {
  const P = paperSize(sheet)
  const m = sheet.margins
  const g = sheet.gap
  const availW = P.w - m.left - m.right
  const availH = P.h - m.top - m.bottom
  const autoCols = fitCount(availW, label.width, g.h)
  const autoRows = fitCount(availH, label.height, g.v)
  const cols = sheet.force ? Math.max(1, Math.round(sheet.cols) || 1) : autoCols
  const rows = sheet.force ? Math.max(1, Math.round(sheet.rows) || 1) : autoRows
  const usedW = cols > 0 ? cols * label.width + (cols - 1) * g.h : 0
  const usedH = rows > 0 ? rows * label.height + (rows - 1) * g.v : 0
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = m.left + c * (label.width + g.h)
      const y = m.top + r * (label.height + g.v)
      cells.push({
        index: r * cols + c, row: r, col: c, x, y,
        out: x + label.width > P.w + EPS || y + label.height > P.h + EPS || x < -EPS || y < -EPS,
        overMargin: x + label.width > P.w - m.right + EPS || y + label.height > P.h - m.bottom + EPS,
      })
    }
  }
  return {
    paper: P, availW, availH, autoCols, autoRows, cols, rows,
    perPage: cols * rows, usedW, usedH, cells,
    overflowX: usedW > availW + EPS,
    overflowY: usedH > availH + EPS,
    outsidePaper: cells.some((c) => c.out),
  }
}

// Ordered list of record indices to print
export function selectedRecordIds(sheet, records) {
  const all = records.map((_, i) => i)
  if (!Array.isArray(sheet.records)) return all
  return sheet.records.filter((i) => i >= 0 && i < records.length)
}

// Splits the print sequence into pages of cells
export function paginate(layout, sheet, records) {
  const per = layout.perPage
  if (!per) return []
  const ids = selectedRecordIds(sheet, records)
  const start = Math.min(Math.max(0, Math.round(sheet.start) || 0), per)
  const copies = Math.max(1, Math.round(sheet.copies) || 1)
  const pages = []
  const makePage = (firstFree, nextRec) => ({
    cells: layout.cells.map((c, i) => ({ ...c, used: i < firstFree, rec: i < firstFree ? null : nextRec(i) })),
  })
  if (sheet.fill === 'page') {
    ids.forEach((id, k) => pages.push(makePage(k === 0 ? start : 0, () => id)))
    if (!pages.length) pages.push(makePage(start, () => null))
  } else {
    const seq = ids.flatMap((id) => Array(copies).fill(id))
    let i = 0
    let p = 0
    do {
      pages.push(makePage(p === 0 ? start : 0, () => (i < seq.length ? seq[i++] : null)))
      p++
    } while (i < seq.length && p < 200)
  }
  pages.forEach((pg) => { pg.count = pg.cells.filter((c) => c.rec !== null).length })
  return pages
}
