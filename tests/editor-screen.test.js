// Zoom shortcuts of the editor screen: they reach the view shown (label canvas or sheet preview), exposed by it.
import { describe, it, expect, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, h, ref, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const { state } = await import('../src/store.js')
const EditorScreen = (await import('../src/components/EditorScreen.vue')).default
const Modal = (await import('../src/components/Modal.vue')).default

const flush = () => new Promise((r) => setTimeout(r, 0))
const key = (k, o = {}) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k, ctrlKey: true, bubbles: true, cancelable: true, ...o }))

let app
afterEach(() => app?.unmount())

function mountEditor() {
  state.ui.view = 'label'
  state.ui.panelOpen = true
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(EditorScreen)
  app.mount('#app')
}
const press = (target, k, type = 'keydown', o = {}) => {
  const e = new KeyboardEvent(type, { key: k, bubbles: true, cancelable: true, ...o })
  target.dispatchEvent(e)
  return e
}

describe('EditorScreen space bar', () => {
  it('pans when nothing in particular has the focus, or in the canvas', async () => {
    mountEditor()
    await flush()
    const e = press(document.body, ' ')
    expect(e.defaultPrevented).toBe(true)
    expect(state.ui.spaceDown).toBe(true)
    press(document.body, ' ', 'keyup')
    expect(state.ui.spaceDown).toBe(false)
    press(document.querySelector('.viewport'), ' ')
    expect(state.ui.spaceDown).toBe(true)
    press(document.body, ' ', 'keyup')
  })

  it('is left to the buttons and check boxes of the panels', async () => {
    mountEditor()
    await flush()
    for (const target of [document.querySelector('.toolbar button'), document.querySelector('.props [role="tab"]'), document.querySelector('.foot button')]) {
      const e = press(target, ' ')
      expect(e.defaultPrevented).toBe(false)
      expect(state.ui.spaceDown).toBe(false)
    }
  })
})

describe('EditorScreen shortcuts and dialogs', () => {
  it('does not apply the editor shortcuts while a dialog is open, even with the focus on the page body', async () => {
    const rect = (id, x) => ({ id, type: 'rect', x, y: 5, w: 10, h: 10, locked: false, hidden: false, style: {}, shape: {} })
    state.template.elements = [rect('z1', 5), rect('z2', 30)]
    state.ui.selected = ['z1']
    mountEditor()
    await flush()
    const open = ref(true)
    const host = document.createElement('div')
    document.body.appendChild(host)
    const modalApp = createApp({ render: () => (open.value ? h(Modal, { title: 'Open a template', onClose: () => { open.value = false } }, { default: () => h('button', 'OK') }) : null) })
    modalApp.mount(host)
    await nextTick()
    press(document.querySelector('[role="dialog"] button'), 'Delete')
    // focus fallen on the page body (element removed): still no shortcut
    document.activeElement.blur()
    for (const k of ['Delete', 'ArrowRight']) press(document.body, k)
    press(document.body, 'a', 'keydown', { ctrlKey: true })
    expect(state.template.elements.map((e) => [e.id, e.x])).toEqual([['z1', 5], ['z2', 30]])
    expect(state.ui.selected).toEqual(['z1'])
    modalApp.unmount()
    host.remove()
    press(document.body, 'ArrowRight')
    expect(state.template.elements[0].x).toBe(5.5)
  })
})

describe('EditorScreen zoom shortcuts', () => {
  it('zoom the label canvas, then the sheet preview once shown', async () => {
    state.ui.view = 'label'
    document.body.innerHTML = '<div id="app"></div>'
    app = createApp(EditorScreen)
    app.mount('#app')
    await flush()
    state.ui.zoom = 1
    key('=')
    expect(state.ui.zoom).toBe(1.25)
    key('-')
    expect(state.ui.zoom).toBe(1)
    // switched within the same tick as the zoom: the label canvas is gone when the zoom ends
    state.ui.view = 'sheet'
    await nextTick()
    await flush()
    state.ui.sheetZoom = 0.5
    key('=')
    expect(state.ui.sheetZoom).toBe(0.67)
    expect(state.ui.zoom).toBe(1)
    key('1')
    expect(state.ui.sheetZoom).toBe(1)
  })
})
