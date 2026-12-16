// Importing the modules starts nothing; initApp starts in order
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { trackListeners } from './helpers.js'

let getItem
let stopListeners

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
  delete window.LabelStudioPrint
  document.getElementById('ls-render')?.remove()
  document.getElementById('ls-qrcode')?.remove()
  getItem = vi.spyOn(Storage.prototype, 'getItem')
  stopListeners = trackListeners()
})

afterEach(() => {
  stopListeners()
  vi.restoreAllMocks()
  history.replaceState(null, '', location.pathname)
})

const at = (address) => history.replaceState(null, '', location.pathname + address)

describe('start-up', () => {
  it('starts nothing when the modules are imported', async () => {
    at('?appareil=tablette#/imprimer')
    const listen = vi.spyOn(window, 'addEventListener')
    await import('../src/startup.js')
    const { route } = await import('../src/router.js')
    const { device } = await import('../src/lib/device.js')
    expect(getItem).not.toHaveBeenCalled()
    expect(listen).not.toHaveBeenCalled()
    expect(document.getElementById('ls-render')).toBeNull()
    expect(device.tablet).toBe(false)
    expect(route.name).toBe('editor')
  })

  it('detects the device before choosing the screen', async () => {
    at('?appareil=tablette#/editeur')
    const { initApp } = await import('../src/startup.js')
    const { route } = await import('../src/router.js')
    const { device } = await import('../src/lib/device.js')
    initApp()
    expect(device.tablet).toBe(true)
    // tablets only generate labels
    expect(route.name).toBe('print')
  })

  it('loads the engine, the demo switch and the draft', async () => {
    localStorage.setItem('labelstudio.admin.v1', '1')
    localStorage.setItem('labelstudio.template.v1', JSON.stringify({ name: 'Draft', label: { width: 50, height: 20 }, elements: [] }))
    const { initApp } = await import('../src/startup.js')
    const { demoSession } = await import('../src/data/demo.js')
    const { state } = await import('../src/store.js')
    initApp()
    expect(document.getElementById('ls-render')).not.toBeNull()
    expect(demoSession.admin).toBe(true)
    expect(state.template.name).toBe('Draft')
  })

  it('follows the address', async () => {
    at('#/imprimer')
    const { initApp } = await import('../src/startup.js')
    const { route } = await import('../src/router.js')
    initApp()
    expect(route.name).toBe('print')
    location.hash = '#/editeur'
    await vi.waitFor(() => expect(route.name).toBe('editor'))
  })
})
