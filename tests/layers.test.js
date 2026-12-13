// Layer list (props/Layers.vue) with the keyboard: each layer reachable, selected with Enter or Space, the arrows
// go from layer to layer, Alt + arrow moves the layer; these keys never reach the editor shortcuts.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const { state } = await import('../src/store.js')
const { baseElement } = await import('../src/lib/template.js')
const Layers = (await import('../src/components/props/Layers.vue')).default

let app
let reached
const listener = (e) => reached.push(e.key)
const names = () => [...document.querySelectorAll('.layer .nm')]
const key = (target, k, o = {}) => {
  const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o })
  target.dispatchEvent(e)
  return e
}
const order = () => state.template.elements.map((e) => e.id)

beforeEach(() => {
  // a at the back, c at the front: the list shows c, b, a
  state.template.elements = ['a', 'b', 'c'].map((id) => ({ ...baseElement('rect'), id }))
  state.ui.selected = []
  reached = []
  window.addEventListener('keydown', listener)
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(Layers)
  app.mount('#app')
})
afterEach(() => {
  window.removeEventListener('keydown', listener)
  app.unmount()
})

describe('Layers keyboard', () => {
  it('makes each layer a button in the Tab order, with its selected state', async () => {
    expect(names().map((n) => [n.getAttribute('role'), n.getAttribute('tabindex')])).toEqual([['button', '0'], ['button', '0'], ['button', '0']])
    state.ui.selected = ['b']
    await nextTick()
    expect(names().map((n) => n.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false'])
    expect(document.querySelector('.layer .icon-btn').getAttribute('aria-label')).toBe('Lock')
  })

  it('selects with Enter or Space, Shift adding to the selection', () => {
    key(names()[0], 'Enter')
    expect(state.ui.selected).toEqual(['c'])
    key(names()[2], ' ', { shiftKey: true })
    expect(state.ui.selected).toEqual(['c', 'a'])
    key(names()[1], 'Enter')
    expect(state.ui.selected).toEqual(['b'])
    expect(reached).toEqual([])
  })

  it('goes from layer to layer with the arrows, Home and End, selecting the layer reached', () => {
    const positions = () => state.template.elements.map((e) => [e.x, e.y])
    const before = positions()
    names()[0].focus()
    key(names()[0], 'ArrowDown')
    expect(document.activeElement).toBe(names()[1])
    expect(state.ui.selected).toEqual(['b'])
    key(names()[1], 'End')
    expect(document.activeElement).toBe(names()[2])
    expect(state.ui.selected).toEqual(['a'])
    key(names()[2], 'ArrowDown')
    expect(document.activeElement).toBe(names()[2])
    key(names()[2], 'Home')
    expect(document.activeElement).toBe(names()[0])
    key(names()[0], 'ArrowUp')
    expect(document.activeElement).toBe(names()[0])
    expect(state.ui.selected).toEqual(['c'])
    // no element moved: the arrows did not reach the editor
    expect(reached).toEqual([])
    expect(positions()).toEqual(before)
  })

  it('moves the layer with Alt + arrow and keeps the focus on it', async () => {
    // b (middle) up the list: towards the front
    names()[1].focus()
    key(names()[1], 'ArrowUp', { altKey: true })
    expect(order()).toEqual(['a', 'c', 'b'])
    await nextTick()
    expect(document.activeElement.textContent).toBe(names()[0].textContent)
    expect(document.activeElement.closest('.layer').dataset.layer).toBe('b')
    // already at the front: nothing moves
    key(document.activeElement, 'ArrowUp', { altKey: true })
    expect(order()).toEqual(['a', 'c', 'b'])
    key(document.activeElement, 'ArrowDown', { altKey: true })
    await nextTick()
    key(document.activeElement, 'ArrowDown', { altKey: true })
    await nextTick()
    expect(order()).toEqual(['b', 'a', 'c'])
    expect(document.activeElement.closest('.layer').dataset.layer).toBe('b')
    expect(reached).toEqual([])
  })
})
