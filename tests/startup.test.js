// Start-up (startup.js): importing the modules starts nothing (no local storage read, no window listener,
// no script); initApp runs the start-up in its order, and its result removes the listeners it added.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

let getItem
let listeners

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
  delete window.LabelStudioPrint
  document.getElementById('ls-render')?.remove()
  document.getElementById('ls-qrcode')?.remove()
  getItem = vi.spyOn(Storage.prototype, 'getItem')
  const add = window.addEventListener
  listeners = []
  vi.spyOn(window, 'addEventListener').mockImplementation(function (type, fn, o) {
    listeners.push(type)
    return add.call(this, type, fn, o)
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  history.replaceState(null, '', location.pathname)
})

const at = (address) => history.replaceState(null, '', location.pathname + address)

describe('start-up', () => {
  it('starts nothing when the modules are imported', async () => {
    at('?appareil=tablette#/imprimer')
    await import('../src/startup.js')
    const { route } = await import('../src/router.js')
    const { device } = await import('../src/lib/device.js')
    expect(getItem).not.toHaveBeenCalled()
    expect(listeners).toEqual([])
    expect(document.getElementById('ls-render')).toBeNull()
    expect(device.tablet).toBe(false)
    expect(route.name).toBe('editor')
  })

  it('detects the device before choosing the screen', async () => {
    at('?appareil=tablette#/editeur')
    const { initApp } = await import('../src/startup.js')
    const { route } = await import('../src/router.js')
    const { device } = await import('../src/lib/device.js')
    const stop = initApp()
    expect(device.tablet).toBe(true)
    // tablets only generate labels: the editor address leads to the print screen
    expect(route.name).toBe('print')
    stop()
  })

  it('loads the engine, the demo switch and the draft', async () => {
    localStorage.setItem('labelstudio.admin.v1', '1')
    localStorage.setItem('labelstudio.template.v1', JSON.stringify({ name: 'Draft', label: { width: 50, height: 20 }, elements: [] }))
    const { initApp } = await import('../src/startup.js')
    const { demoSession } = await import('../src/data/demo.js')
    const { state } = await import('../src/store.js')
    const stop = initApp()
    expect(document.getElementById('ls-render')).not.toBeNull()
    expect(demoSession.admin).toBe(true)
    expect(state.template.name).toBe('Draft')
    stop()
  })

  it('follows the address until stopped', async () => {
    at('#/imprimer')
    const { initApp } = await import('../src/startup.js')
    const { route } = await import('../src/router.js')
    const stop = initApp()
    expect(route.name).toBe('print')
    location.hash = '#/editeur'
    await vi.waitFor(() => expect(route.name).toBe('editor'))
    stop()
    location.hash = '#/imprimer'
    await new Promise((r) => setTimeout(r, 10))
    expect(route.name).toBe('editor')
  })
})
