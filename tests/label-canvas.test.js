// Label canvas (LabelCanvas.vue): pointer moves without re-rendering the canvas, move and resize with the
// pointer (grid, QR code kept square), selection shown on top.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, h, nextTick } from 'vue'
import { PX_PER_MM } from '../src/lib/units.js'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const store = await import('../src/store.js')
const LabelCanvas = (await import('../src/components/LabelCanvas.vue')).default
const { state } = store

const pointer = (type, o = {}) => new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, ...o })
// Screen px for a length in mm at zoom 1 (the label layer is at 0, 0 in the test DOM)
const px = (mm) => mm * PX_PER_MM
const el = (id, type, x, y, w, height, extra = {}) => ({ id, type, x, y, w, h: height, locked: false, hidden: false, style: {}, ...extra })

let app
let updates
// Mounts the canvas, then sets the zoom to 1 once the fit done at mount (empty view in the test DOM) is over;
// the renders are counted from there
async function mount() {
  document.body.innerHTML = '<div id="app" style="width:800px;height:600px"></div>'
  app = createApp({ render: () => h(LabelCanvas) })
  app.mixin({ updated() { if (this.$options.__name === 'LabelCanvas') updates++ } })
  app.mount('#app')
  await new Promise((r) => setTimeout(r, 0))
  state.ui.zoom = 1
  await nextTick()
  updates = 0
}

beforeEach(() => {
  state.template.label.width = 70
  state.template.label.height = 40
  state.template.label.safety = 0
  state.template.images = []
  state.template.elements = [el('a', 'rect', 5, 5, 20, 10), el('q', 'qr', 40, 10, 20, 20)]
  state.ui.selected = []
  state.ui.zoom = 1
  state.ui.view = 'label'
  state.ui.smartGuides = false
  state.ui.grid = { show: true, snap: true, step: 1 }
  state.ui.cursor = null
})
afterEach(() => app?.unmount())

describe('LabelCanvas', () => {
  it('follows the pointer without rendering the canvas again', async () => {
    await mount()
    const vp = document.querySelector('.viewport')
    for (let i = 0; i < 20; i++) {
      vp.dispatchEvent(pointer('pointermove', { clientX: px(10 + i), clientY: px(12) }))
      await nextTick()
    }
    expect(updates).toBe(0)
    expect(state.ui.cursor.x).toBeCloseTo(29)
    expect(document.querySelector('.coord').textContent).toBe('X 29  Y 12 mm')
  })

  it('moves the selection with the pointer, on the grid', async () => {
    await mount()
    document.querySelector('.hit').dispatchEvent(pointer('pointerdown', { clientX: px(10), clientY: px(10) }))
    window.dispatchEvent(pointer('pointermove', { clientX: px(17.4), clientY: px(12.2) }))
    window.dispatchEvent(pointer('pointerup'))
    expect(state.ui.selected).toEqual(['a'])
    expect(state.template.elements[0]).toMatchObject({ x: 12, y: 7 })
  })

  it('selects the element alone on a click without moving in a multiple selection; Shift takes it out', async () => {
    state.ui.selected = ['a', 'q']
    await mount()
    const hit = document.querySelector('.hit')
    hit.dispatchEvent(pointer('pointerdown', { clientX: px(10), clientY: px(10), shiftKey: true }))
    window.dispatchEvent(pointer('pointerup'))
    expect(state.ui.selected).toEqual(['q'])
    state.ui.selected = ['a', 'q']
    hit.dispatchEvent(pointer('pointerdown', { clientX: px(10), clientY: px(10) }))
    window.dispatchEvent(pointer('pointerup'))
    expect(state.ui.selected).toEqual(['a'])
    expect(state.template.elements[0]).toMatchObject({ x: 5, y: 5 })
  })

  it('keeps a QR code square when resized by a side handle', async () => {
    state.ui.selected = ['q']
    state.ui.grid.snap = false
    await mount()
    document.querySelector('.hdl-e').dispatchEvent(pointer('pointerdown', { clientX: px(60), clientY: px(20) }))
    window.dispatchEvent(pointer('pointermove', { clientX: px(66), clientY: px(20) }))
    window.dispatchEvent(pointer('pointerup'))
    expect(state.template.elements[1]).toMatchObject({ x: 40, y: 7, w: 26, h: 26 })
  })

  it('makes each visible element reachable with Tab, named, and selected when reached', async () => {
    await mount()
    const hits = [...document.querySelectorAll('.hit')]
    expect(hits.map((hit) => [hit.getAttribute('tabindex'), hit.getAttribute('role')])).toEqual([['0', 'button'], ['0', 'button']])
    expect(hits[0].getAttribute('aria-label')).toBe(hits[0].title)
    hits[1].focus()
    expect(state.ui.selected).toEqual(['q'])
    await nextTick()
    expect(hits[1].getAttribute('aria-pressed')).toBe('true')
    // reached again while part of a multiple selection: the selection is kept
    state.ui.selected = ['a', 'q']
    hits[0].focus()
    expect(state.ui.selected).toEqual(['a', 'q'])
  })

  it('selects with Enter, Shift + Enter adding or taking out', async () => {
    await mount()
    const hits = [...document.querySelectorAll('.hit')]
    hits[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(state.ui.selected).toEqual(['a'])
    hits[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true }))
    expect(state.ui.selected).toEqual(['a', 'q'])
    hits[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true }))
    expect(state.ui.selected).toEqual(['a'])
  })

  it('takes the focus on a click without the focus changing the selection made by the pointer', async () => {
    state.ui.selected = ['a', 'q']
    await mount()
    const hit = document.querySelectorAll('.hit')[1]
    // Shift + click takes q out of the selection: getting the focus must not select it again
    hit.dispatchEvent(pointer('pointerdown', { clientX: px(45), clientY: px(15), shiftKey: true }))
    window.dispatchEvent(pointer('pointerup'))
    expect(document.activeElement).toBe(hit)
    expect(state.ui.selected).toEqual(['a'])
  })

  it('adds an element that was not selected with Shift + click, the focus not changing the selection', async () => {
    state.ui.selected = ['a']
    await mount()
    const hit = document.querySelectorAll('.hit')[1]
    hit.dispatchEvent(pointer('pointerdown', { clientX: px(45), clientY: px(15), shiftKey: true }))
    window.dispatchEvent(pointer('pointerup'))
    expect(document.activeElement).toBe(hit)
    expect(state.ui.selected).toEqual(['a', 'q'])
  })

  it('shows the handles of a single unlocked element, and the frame of a multiple selection', async () => {
    state.ui.selected = ['a']
    await mount()
    expect(document.querySelectorAll('.hdl')).toHaveLength(8)
    expect(document.querySelector('.dim').textContent).toBe('20 × 10')
    state.template.elements[0].locked = true
    await nextTick()
    expect(document.querySelector('.hdl')).toBeNull()
    state.ui.selected = ['a', 'q']
    await nextTick()
    expect(document.querySelector('.multi')).not.toBeNull()
  })
})
