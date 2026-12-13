import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

// The test DOM does not run <script> elements: the shared engine (an ES5 script that sets
// window.LabelStudioPrint) is evaluated here, before lib/engine.js looks for it
const renderJs = fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')
new Function(renderJs).call(window)
const { lsp, computeLayout, paginate, pageCount, labelCount } = await import('../src/lib/engine.js')

const label = { width: 70, height: 37 }
const sheet = (o = {}) => ({
  paper: 'A4',
  orientation: 'portrait',
  margins: { top: 0.5, right: 0, bottom: 0.5, left: 0 },
  gap: { h: 0, v: 0 },
  copies: 1,
  start: 0,
  fill: 'successive',
  records: null,
  ...o,
})
const records = (n) => Array.from({ length: n }, (_, i) => ({ _id: i + 1 }))

describe('lib/engine totals', () => {
  it('loads the shared rendering engine', () => {
    expect(typeof lsp()?.paginate).toBe('function')
  })

  it('agrees with the pagination below the page limit', () => {
    for (const s of [sheet(), sheet({ copies: 3, start: 5 }), sheet({ fill: 'page', start: 2 })]) {
      const lay = computeLayout(s, label)
      const pages = paginate(lay, s, records(50))
      expect(labelCount(lay, s, records(50))).toBe(pages.reduce((a, p) => a + p.count, 0))
      expect(pageCount({ label }, s, records(50))).toBe(pages.length)
    }
  })

  it('counts every label and page of a selection larger than 200 sheets', () => {
    const s = sheet({ copies: 2 })
    const lay = computeLayout(s, label) // 24 labels per A4 sheet
    const recs = records(5000)
    expect(paginate(lay, s, recs)).toHaveLength(200)
    expect(labelCount(lay, s, recs)).toBe(10000)
    expect(pageCount({ label }, s, recs)).toBe(Math.ceil(10000 / lay.perPage))
  })

  it('counts nothing when the label does not fit on the paper', () => {
    const s = sheet()
    const lay = computeLayout(s, { width: 300, height: 37 })
    expect(labelCount(lay, s, records(10))).toBe(0)
  })
})
