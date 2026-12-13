// Modal dialog (Modal.vue): dialog role and name, initial focus, focus kept inside (Tab and Shift+Tab), Escape
// for the modal on top only, focus given back when it closes (to the modal below, or left on the page, when the
// element it came from is gone); list of the open modals (lib/modals.js).
import { describe, it, expect, afterEach } from 'vitest'
import { createApp, h, ref, nextTick } from 'vue'
import Modal from '../src/components/Modal.vue'
import { openModals, addModal, removeModal, modalOpen } from '../src/lib/modals'

let app
let outer
let inner
let closes
function mount() {
  document.body.innerHTML = '<button id="opener">Open</button><div id="app"></div>'
  document.getElementById('opener').focus()
  outer = ref(true)
  inner = ref(false)
  closes = []
  app = createApp({
    render: () => (outer.value
      ? h(Modal, { title: 'Rename template', onClose: () => { closes.push('outer'); outer.value = false } }, {
          default: () => [
            h('input', { id: 'name', autofocus: true }),
            h('button', { id: 'b1' }, 'One'),
            inner.value ? h(Modal, { title: 'Inner', onClose: () => { closes.push('inner'); inner.value = false } }, { default: () => h('button', { id: 'in1' }, 'In') }) : null,
          ],
          footer: () => [h('button', { id: 'ok' }, 'OK'), h('button', { id: 'skip', tabindex: -1 }, 'Out of the Tab order')],
        })
      : null),
  })
  app.mount('#app')
}
const key = (k, o = {}) => {
  const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...o })
  ;(document.activeElement || document.body).dispatchEvent(e)
  return e
}
const active = () => document.activeElement

afterEach(() => app?.unmount())

describe('Modal', () => {
  it('is a modal dialog named by its title', async () => {
    mount()
    await nextTick()
    const dialog = document.querySelector('[role="dialog"]')
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')).textContent).toBe('Rename template')
    expect(dialog.querySelector('header button').getAttribute('aria-label')).toBe('Close')
  })

  it('gives the focus to the field marked autofocus', async () => {
    mount()
    await nextTick()
    expect(active().id).toBe('name')
  })

  it('keeps the focus inside: Tab after the last element, Shift+Tab before the first', async () => {
    mount()
    await nextTick()
    const close = document.querySelector('[role="dialog"] header button')
    document.getElementById('ok').focus()
    expect(key('Tab').defaultPrevented).toBe(true)
    expect(active()).toBe(close)
    expect(key('Tab', { shiftKey: true }).defaultPrevented).toBe(true)
    expect(active().id).toBe('ok')
    // inside the list, Tab is left to the browser
    document.getElementById('name').focus()
    expect(key('Tab').defaultPrevented).toBe(false)
  })

  it('brings back the focus moved outside', async () => {
    mount()
    await nextTick()
    document.getElementById('opener').focus()
    expect(document.querySelector('[role="dialog"]').contains(active())).toBe(true)
  })

  it('closes on Escape without passing the key on, and gives the focus back', async () => {
    mount()
    await nextTick()
    let reached = false
    const listener = () => { reached = true }
    window.addEventListener('keydown', listener)
    key('Escape')
    window.removeEventListener('keydown', listener)
    expect(closes).toEqual(['outer'])
    expect(reached).toBe(false)
    await nextTick()
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(active().id).toBe('opener')
  })

  it('brings the focus back into the modal when the focused element is removed', async () => {
    mount()
    await nextTick()
    const button = document.getElementById('b1')
    button.focus()
    button.remove()
    await new Promise((r) => setTimeout(r, 0))
    expect(document.querySelector('[role="dialog"]').contains(active())).toBe(true)
  })

  it('gives the focus to the modal below when the element it came from is gone', async () => {
    mount()
    await nextTick()
    // the element that had the focus when the inner modal opened is removed meanwhile
    const button = document.getElementById('b1')
    button.focus()
    inner.value = true
    await nextTick()
    button.remove()
    key('Escape')
    await nextTick()
    expect(closes).toEqual(['inner'])
    expect(document.querySelector('[role="dialog"]').contains(active())).toBe(true)
  })

  it('closes only the modal on top, then the one below', async () => {
    mount()
    await nextTick()
    document.getElementById('b1').focus()
    inner.value = true
    await nextTick()
    expect(active().id).toBe('in1')
    // focus trap of the modal on top only
    expect(key('Tab').defaultPrevented).toBe(true)
    expect(document.querySelectorAll('[role="dialog"]')[1].contains(active())).toBe(true)
    key('Escape')
    await nextTick()
    expect(closes).toEqual(['inner'])
    expect(active().id).toBe('b1')
    key('Escape')
    await nextTick()
    expect(closes).toEqual(['inner', 'outer'])
    expect(active().id).toBe('opener')
  })

  it('leaves the focus on the page when the element it came from is gone and no modal is below', async () => {
    mount()
    await nextTick()
    document.getElementById('opener').remove()
    key('Escape')
    await nextTick()
    expect(closes).toEqual(['outer'])
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(openModals).toEqual([])
    expect(active() === document.body || active() === null).toBe(true)
  })
})

describe('lib/modals', () => {
  it('takes out only a modal that is in the list', () => {
    const a = {}
    const b = {}
    addModal(a)
    addModal(b)
    removeModal({})
    expect(openModals).toEqual([a, b])
    expect(modalOpen()).toBe(true)
    removeModal(a)
    expect(openModals).toEqual([b])
    removeModal(a)
    expect(openModals).toEqual([b])
    removeModal(b)
    expect(modalOpen()).toBe(false)
  })
})
