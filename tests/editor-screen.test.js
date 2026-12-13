// Zoom shortcuts of the editor screen: they reach the view shown (label canvas or sheet preview), exposed by it.
import { describe, it, expect, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const { state } = await import('../src/store.js')
const EditorScreen = (await import('../src/components/EditorScreen.vue')).default

const flush = () => new Promise((r) => setTimeout(r, 0))
const key = (k, o = {}) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k, ctrlKey: true, bubbles: true, cancelable: true, ...o }))

let app
afterEach(() => app?.unmount())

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
