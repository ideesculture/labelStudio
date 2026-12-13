// Tabs and menus: ARIA roles and states, keyboard (arrows, Home, End, Escape), keys kept from the editor shortcuts.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const { state } = await import('../src/store.js')
const PropertiesPanel = (await import('../src/components/PropertiesPanel.vue')).default
const TemplateMenu = (await import('../src/components/TemplateMenu.vue')).default
const { onTabKeydown } = await import('../src/lib/tabs.js')

let app
function mount(component) {
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(component)
  app.mount('#app')
}
const key = (target, k, o = {}) => {
  const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o })
  target.dispatchEvent(e)
  return e
}
// Keys that reach the window, where the editor shortcuts listen
let reached
const listener = (e) => reached.push(e.key)

beforeEach(() => {
  reached = []
  window.addEventListener('keydown', listener)
  state.template.elements = []
  state.ui.selected = []
  state.ui.panelTab = 'element'
})
afterEach(() => {
  window.removeEventListener('keydown', listener)
  app?.unmount()
})

describe('properties panel tabs', () => {
  it('have the roles and states of the tabs pattern', () => {
    mount(PropertiesPanel)
    const list = document.querySelector('[role="tablist"]')
    const tabs = [...list.querySelectorAll('[role="tab"]')]
    expect(tabs.map((b) => b.textContent.trim())).toEqual(['Element', 'Label', 'Sheet'])
    expect(tabs.map((b) => b.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false'])
    expect(tabs.map((b) => b.getAttribute('tabindex'))).toEqual(['0', '-1', '-1'])
    // the collapse button is not inside the tab list
    expect(list.querySelector('.close')).toBeNull()
    const panel = document.querySelector('[role="tabpanel"]')
    expect(tabs[0].getAttribute('aria-controls')).toBe(panel.id)
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[0].id)
  })

  it('move with the arrows, Home and End, without reaching the editor shortcuts', async () => {
    mount(PropertiesPanel)
    const list = document.querySelector('[role="tablist"]')
    const tabs = () => [...list.querySelectorAll('[role="tab"]')]
    tabs()[0].focus()
    key(tabs()[0], 'ArrowRight')
    await nextTick()
    expect(state.ui.panelTab).toBe('label')
    expect(document.activeElement).toBe(tabs()[1])
    expect(tabs()[1].getAttribute('tabindex')).toBe('0')
    expect(document.querySelector('[role="tabpanel"]').getAttribute('aria-labelledby')).toBe(tabs()[1].id)
    key(tabs()[1], 'End')
    expect(state.ui.panelTab).toBe('sheet')
    key(tabs()[2], 'ArrowRight')
    expect(state.ui.panelTab).toBe('element')
    key(tabs()[0], 'ArrowLeft')
    expect(state.ui.panelTab).toBe('sheet')
    key(tabs()[2], 'Home')
    expect(state.ui.panelTab).toBe('element')
    expect(reached).toEqual([])
    // other keys go on
    key(tabs()[0], 'a')
    expect(reached).toEqual(['a'])
  })
})

describe('onTabKeydown', () => {
  it('ignores the keys it does not handle', () => {
    let selected = null
    const e = new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true })
    onTabKeydown(e, ['a', 'b'], 'a', (id) => { selected = id })
    expect(selected).toBeNull()
    expect(e.defaultPrevented).toBe(false)
  })
})

describe('template menu', () => {
  const button = () => document.querySelector('.tbtn')
  const items = () => [...document.querySelectorAll('[role="menuitem"]')]

  it('is a menu button: closed, then open on the arrow down with the focus on the first item', async () => {
    mount(TemplateMenu)
    expect(button().getAttribute('aria-haspopup')).toBe('menu')
    expect(button().getAttribute('aria-expanded')).toBe('false')
    button().focus()
    key(button(), 'ArrowDown')
    await nextTick()
    await nextTick()
    expect(button().getAttribute('aria-expanded')).toBe('true')
    const menu = document.querySelector('[role="menu"]')
    expect(button().getAttribute('aria-controls')).toBe(menu.id)
    expect(items().length).toBeGreaterThan(5)
    expect(document.activeElement).toBe(items()[0])
    expect(reached).toEqual([])
  })

  it('moves between the items with the arrows, skipping the disabled one, and wraps', async () => {
    mount(TemplateMenu)
    button().click()
    await nextTick()
    await nextTick()
    const enabled = items().filter((b) => !b.disabled)
    expect(document.activeElement).toBe(enabled[0])
    key(document.activeElement, 'ArrowUp')
    expect(document.activeElement).toBe(enabled[enabled.length - 1])
    key(document.activeElement, 'ArrowDown')
    expect(document.activeElement).toBe(enabled[0])
    key(document.activeElement, 'End')
    expect(document.activeElement).toBe(enabled[enabled.length - 1])
    key(document.activeElement, 'Home')
    key(document.activeElement, 'ArrowDown')
    expect(document.activeElement).toBe(enabled[1])
    expect(reached).toEqual([])
  })

  it('goes to the last item on the up arrow, and to the first on the down arrow, from the menu container', async () => {
    mount(TemplateMenu)
    button().click()
    await nextTick()
    await nextTick()
    const enabled = items().filter((b) => !b.disabled)
    const container = document.querySelector('.menu')
    container.focus()
    key(container, 'ArrowUp')
    expect(document.activeElement).toBe(enabled[enabled.length - 1])
    container.focus()
    key(container, 'ArrowDown')
    expect(document.activeElement).toBe(enabled[0])
  })

  it('closes on Escape, gives the focus back to its button, and keeps the key from the editor', async () => {
    mount(TemplateMenu)
    button().click()
    await nextTick()
    await nextTick()
    key(document.activeElement, 'Escape')
    await nextTick()
    expect(document.querySelector('[role="menu"]')).toBeNull()
    expect(button().getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button())
    expect(reached).toEqual([])
    // menu closed: Escape goes on to the editor (selection cleared)
    key(button(), 'Escape')
    expect(reached).toEqual(['Escape'])
  })
})
