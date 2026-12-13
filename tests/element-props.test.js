// Properties of the selected element (props/ElementProps.vue and its sections in props/element/): sections
// shown for each type of element, fields bound to the element, change of rendering (setElementType).
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const store = await import('../src/store.js')
const { baseElement } = await import('../src/lib/template.js')
const ElementProps = (await import('../src/components/props/ElementProps.vue')).default
const { state } = store

let app
function mount() {
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(ElementProps)
  app.mount('#app')
}
// Titles of the sections, the list of layers (always shown last) left aside
const titles = () => [...document.querySelectorAll('.sec-toggle span')].map((s) => s.textContent).filter((s) => !s.startsWith('Layers'))
// An element of the given type, alone in the template and selected
function only(type, extra = {}) {
  const e = { ...baseElement(type), id: 'e1', x: 2, y: 3, w: 20, h: 10, ...extra }
  state.template.elements = [e]
  state.ui.selected = ['e1']
  return state.template.elements[0]
}

beforeEach(() => {
  state.template.elements = []
  state.ui.selected = []
})
afterEach(() => app?.unmount())

describe('ElementProps', () => {
  it('shows the sections of a text box, and of a barcode with its value under the code', async () => {
    only('text', { source: 'free', text: 'Hello' })
    mount()
    expect(titles()).toEqual(['Content', 'Position and size', 'Typography', 'Box'])
    state.template.elements[0].type = 'barcode'
    state.template.elements[0].code = { showText: true }
    await nextTick()
    expect(titles()).toEqual(['Content', 'Position and size', 'Text under the code', 'Code', 'Box'])
  })

  it('shows the sections of a rectangle, a line and an image', async () => {
    only('rect')
    mount()
    expect(titles()).toEqual(['Position and size', 'Stroke'])
    state.template.elements[0].type = 'line'
    await nextTick()
    expect(titles()).toEqual(['Position and size', 'Stroke'])
    expect(document.querySelector('.sec-body .hint')).not.toBeNull()
    state.template.elements[0].type = 'image'
    await nextTick()
    expect(titles()).toEqual(['Position and size', 'Image', 'Box'])
  })

  it('shows the multiple selection, and nothing when no element is selected', async () => {
    only('rect')
    state.template.elements.push({ ...baseElement('rect'), id: 'e2', x: 30, y: 3, w: 5, h: 5 })
    state.ui.selected = ['e1', 'e2']
    mount()
    expect(titles()).toEqual(['Align and distribute', 'Position'])
    state.ui.selected = []
    await nextTick()
    expect(document.querySelector('.empty')).not.toBeNull()
  })

  it('writes the fields of the sections into the selected element', async () => {
    const e = only('text', { source: 'free', text: 'Hello' })
    mount()
    const prefix = document.querySelector('input[spellcheck="false"]')
    prefix.value = 'INV-'
    prefix.dispatchEvent(new Event('input'))
    expect(e.prefix).toBe('INV-')
    document.querySelector('textarea').value = 'Bye'
    document.querySelector('textarea').dispatchEvent(new Event('input'))
    expect(e.text).toBe('Bye')
  })

  it('makes a QR code square when the rendering of a text changes to QR', async () => {
    const e = only('text', { source: 'free', w: 30, h: 12 })
    mount()
    const qr = [...document.querySelectorAll('.seg button, button')].find((b) => b.textContent.trim() === 'QR')
    qr.click()
    await nextTick()
    expect(e).toMatchObject({ type: 'qr', w: 12, h: 12 })
    expect(e.style.padding).toBe(0)
    expect(titles()).toContain('Code')
  })
})

describe('setElementType', () => {
  const text = (extra = {}) => ({ ...baseElement('text'), w: 30, h: 4, ...extra })

  it('sets a monospaced centred text and a minimum height for a barcode', () => {
    const e = text()
    e.style.size = 9
    store.setElementType(e, 'barcode')
    expect(e).toMatchObject({ type: 'barcode', h: 8 })
    expect(e.style).toMatchObject({ font: 'plex-mono', size: 6, align: 'center', padding: 0 })
  })

  it('makes a QR code square, between 8 and 20 mm', () => {
    const small = text({ w: 30, h: 4 })
    store.setElementType(small, 'qr')
    expect([small.w, small.h]).toEqual([8, 8])
    const large = text({ w: 40, h: 30 })
    store.setElementType(large, 'qr')
    expect([large.w, large.h]).toEqual([20, 20])
  })

  it('gives a free text to a text without source, and leaves an element of the same type alone', () => {
    const e = { ...baseElement('barcode'), source: null }
    store.setElementType(e, 'text')
    expect(e.source).toBe('free')
    const same = text({ w: 30 })
    store.setElementType(same, 'text')
    expect(same.w).toBe(30)
  })
})
