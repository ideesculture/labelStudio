// Drag listeners of the editor: the history paused by a drag is always resumed (release, pointercancel,
// component unmounted in the middle of a drag).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, h, ref } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

vi.mock('../src/store.js', async (importOriginal) => {
  const m = await importOriginal()
  return { ...m, pauseHistory: vi.fn(m.pauseHistory), resumeHistory: vi.fn(m.resumeHistory) }
})

const store = await import('../src/store.js')
const NumField = (await import('../src/components/NumField.vue')).default
const LabelCanvas = (await import('../src/components/LabelCanvas.vue')).default

const pointer = (type, o = {}) => new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, ...o })
const balance = () => store.pauseHistory.mock.calls.length - store.resumeHistory.mock.calls.length

let app
// Mounts a component; returns the ref of its instance (exposed functions)
function mount(component, props = {}) {
  document.body.innerHTML = '<div id="app" style="width:800px;height:600px"></div>'
  const instance = ref(null)
  app = createApp({ render: () => h(component, { ...props, ref: instance }) })
  app.mount('#app')
  return instance
}

beforeEach(() => {
  store.pauseHistory.mockClear()
  store.resumeHistory.mockClear()
})
afterEach(() => app?.unmount())

describe('NumField scrubbing', () => {
  it('resumes the history when the pointer is released', () => {
    mount(NumField, { modelValue: 5, label: 'W' })
    document.querySelector('.num-label').dispatchEvent(pointer('pointerdown', { clientX: 10 }))
    expect(store.pauseHistory).toHaveBeenCalledTimes(1)
    window.dispatchEvent(pointer('pointerup'))
    expect(balance()).toBe(0)
  })

  it('resumes the history on pointercancel', () => {
    mount(NumField, { modelValue: 5, label: 'W' })
    document.querySelector('.num-label').dispatchEvent(pointer('pointerdown', { clientX: 10 }))
    window.dispatchEvent(pointer('pointercancel'))
    expect(store.pauseHistory).toHaveBeenCalledTimes(1)
    expect(balance()).toBe(0)
  })

  it('resumes the history when unmounted in the middle of a scrub', () => {
    mount(NumField, { modelValue: 5, label: 'W' })
    document.querySelector('.num-label').dispatchEvent(pointer('pointerdown', { clientX: 10 }))
    app.unmount()
    app = null
    expect(balance()).toBe(0)
    expect(document.body.style.cursor).toBe('')
  })

  it('closes a scrub whose release was never received before starting another', () => {
    mount(NumField, { modelValue: 5, label: 'W' })
    const lbl = document.querySelector('.num-label')
    lbl.dispatchEvent(pointer('pointerdown', { clientX: 10 }))
    lbl.dispatchEvent(pointer('pointerdown', { clientX: 20 }))
    window.dispatchEvent(pointer('pointerup'))
    expect(store.pauseHistory).toHaveBeenCalledTimes(2)
    expect(balance()).toBe(0)
  })
})

describe('LabelCanvas drag', () => {
  beforeEach(() => {
    store.state.template.elements = [{ id: 'a', type: 'rect', x: 5, y: 5, w: 20, h: 10, locked: false, hidden: false, style: {} }]
    store.state.ui.selected = []
    store.state.ui.view = 'label'
  })

  it('resumes the history when unmounted in the middle of a move', () => {
    mount(LabelCanvas)
    document.querySelector('.hit').dispatchEvent(pointer('pointerdown', { clientX: 30, clientY: 30 }))
    expect(store.pauseHistory).toHaveBeenCalledTimes(1)
    app.unmount()
    app = null
    expect(balance()).toBe(0)
  })

  it('resumes the history on pointercancel during a move', () => {
    mount(LabelCanvas)
    document.querySelector('.hit').dispatchEvent(pointer('pointerdown', { clientX: 30, clientY: 30 }))
    window.dispatchEvent(pointer('pointercancel'))
    expect(balance()).toBe(0)
  })

  it('closes a move whose release was never received before starting another', () => {
    mount(LabelCanvas)
    const hit = document.querySelector('.hit')
    hit.dispatchEvent(pointer('pointerdown', { clientX: 30, clientY: 30 }))
    hit.dispatchEvent(pointer('pointerdown', { clientX: 30, clientY: 30 }))
    window.dispatchEvent(pointer('pointerup'))
    expect(store.pauseHistory).toHaveBeenCalledTimes(2)
    expect(balance()).toBe(0)
  })

  it('closes a resize whose release was never received before starting another', () => {
    store.state.ui.selected = ['a']
    mount(LabelCanvas)
    const handle = document.querySelector('.hdl-se')
    handle.dispatchEvent(pointer('pointerdown', { clientX: 30, clientY: 30 }))
    handle.dispatchEvent(pointer('pointerdown', { clientX: 30, clientY: 30 }))
    window.dispatchEvent(pointer('pointerup'))
    expect(store.pauseHistory).toHaveBeenCalledTimes(2)
    expect(balance()).toBe(0)
  })
})

describe('zoom steps of the views', () => {
  const SheetPreview = () => import('../src/components/SheetPreview.vue')

  it('keeps its own steps in the sheet preview, and the canvas steps in the label canvas', async () => {
    let view = mount((await SheetPreview()).default)
    await new Promise((r) => setTimeout(r, 0))
    store.state.ui.sheetZoom = 0.1
    view.value.zoomIn()
    expect(store.state.ui.sheetZoom).toBe(0.15)
    view.value.zoomIn()
    expect(store.state.ui.sheetZoom).toBe(0.2)
    app.unmount()
    view = mount(LabelCanvas)
    await new Promise((r) => setTimeout(r, 0))
    store.state.ui.zoom = 0.1
    view.value.zoomIn()
    expect(store.state.ui.zoom).toBe(0.125)
  })
})
