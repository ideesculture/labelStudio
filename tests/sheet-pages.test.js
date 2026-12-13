// Preview of the filled sheets of the print screens (SheetPages.vue): only the sheets shown are built, and the
// captions give the number of sheets of the whole print, beyond the 200 sheets the pagination used to stop at.
import { describe, it, expect, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, h } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const { createDefaultTemplate } = await import('../src/lib/template.js')
const SheetPages = (await import('../src/components/SheetPages.vue')).default

let app
function mount(props) {
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp({ render: () => h(SheetPages, props) })
  app.mount('#app')
}
afterEach(() => app?.unmount())

const template = createDefaultTemplate()
const sheet = { ...template.sheet, copies: 1, start: 0, fill: 'successive', records: null }
const records = (n) => Array.from({ length: n }, (_, i) => ({ id: i + 1 }))
const perPage = () => window.LabelStudioPrint.layout({ label: template.label }, sheet).perPage

describe('SheetPages', () => {
  it('builds the sheets shown only, and counts all the sheets of the print', () => {
    const n = perPage() * 250 + 1
    mount({ template, sheet, records: records(n), maxPages: 3 })
    expect(document.querySelectorAll('.pwrap')).toHaveLength(3)
    expect(document.querySelector('.pcap').textContent).toContain('Sheet 1 of 251')
    expect(document.querySelector('.more').textContent).toBe('+ 248 sheets not shown, included in the print job.')
  })

  it('shows every sheet when they all fit', () => {
    mount({ template, sheet, records: records(perPage() + 1), maxPages: 8 })
    expect(document.querySelectorAll('.pwrap')).toHaveLength(2)
    expect(document.querySelector('.pcap').textContent).toContain('Sheet 1 of 2')
    expect(document.querySelector('.more')).toBeNull()
  })
})
