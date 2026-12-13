// useZoomPan (label canvas and sheet preview): zoom steps, fit, panning listeners.
import { describe, it, expect, afterEach } from 'vitest'
import { createApp, ref, h } from 'vue'
import { nextZoomStep, fitZoom, wheelZoomFactor, useZoomPan, ZOOM_STEPS } from '../src/composables/useZoomPan.js'
import { PX_PER_MM } from '../src/lib/units.js'

const pointer = (type, o = {}) => new MouseEvent(type, { bubbles: true, cancelable: true, ...o })

describe('zoom helpers', () => {
  it('moves to the next zoom step, and stays at either end', () => {
    expect(nextZoomStep(1, 1)).toBe(1.25)
    expect(nextZoomStep(1, -1)).toBe(0.75)
    expect(nextZoomStep(0.3, 1)).toBe(0.333)
    expect(nextZoomStep(0.3, -1)).toBe(0.25)
    expect(nextZoomStep(8, 1)).toBe(8)
    expect(nextZoomStep(0.1, -1)).toBe(0.1)
    expect([...ZOOM_STEPS].sort((a, b) => a - b)).toEqual(ZOOM_STEPS)
  })

  it('fits a content in a view, within the zoom limits, rounded to 1 %', () => {
    const z = fitZoom({ w: 800, h: 600 }, { w: 70, h: 37 }, { x: 80, y: 80 })
    expect(z).toBe(Math.round((720 / (70 * PX_PER_MM)) * 100) / 100)
    expect(fitZoom({ w: 800, h: 600 }, { w: 1, h: 1 }, { x: 80, y: 80 })).toBe(8)
    expect(fitZoom({ w: 100, h: 100 }, { w: 2000, h: 2000 }, { x: 80, y: 80 })).toBe(0.1)
  })

  it('zooms in when the wheel goes up', () => {
    expect(wheelZoomFactor({ deltaY: -100, deltaMode: 0 })).toBeGreaterThan(1)
    expect(wheelZoomFactor({ deltaY: 3, deltaMode: 1 })).toBeLessThan(1)
  })
})

describe('useZoomPan', () => {
  let app
  let view
  function mount() {
    view = null
    app = createApp({
      setup() {
        const viewport = ref(null)
        const zoom = ref(1)
        view = useZoomPan({
          viewport, zoom,
          anchor: () => () => {},
          content: () => ({ w: 70, h: 37 }),
          fitMargin: { x: 80, y: 80 },
          afterFit: () => {},
          panWhen: (e) => e.button === 1,
        })
        view.zoom = zoom
        view.viewport = viewport
        return () => h('div', { ref: viewport, class: 'vp', onPointerdown: view.startPan })
      },
    })
    document.body.innerHTML = '<div id="app"></div>'
    app.mount('#app')
  }
  afterEach(() => app?.unmount())

  it('gives the zoom commands of the keyboard shortcuts', () => {
    mount()
    view.zoomCommands.zoomIn()
    expect(view.zoom.value).toBe(1.25)
    view.zoomCommands.zoomOut()
    view.zoomCommands.zoomOut()
    expect(view.zoom.value).toBe(0.75)
    view.zoomCommands.actual()
    expect(view.zoom.value).toBe(1)
  })

  it('pans with the middle button and stops on pointercancel', () => {
    mount()
    const vp = document.querySelector('.vp')
    vp.dispatchEvent(pointer('pointerdown', { button: 1, clientX: 100, clientY: 100 }))
    expect(view.panning.value).toBe(true)
    window.dispatchEvent(pointer('pointermove', { clientX: 90, clientY: 100 }))
    expect(vp.scrollLeft).toBe(10)
    window.dispatchEvent(pointer('pointercancel'))
    expect(view.panning.value).toBe(false)
    window.dispatchEvent(pointer('pointermove', { clientX: 50, clientY: 100 }))
    expect(vp.scrollLeft).toBe(10)
  })

  it('does not pan with the main button', () => {
    mount()
    document.querySelector('.vp').dispatchEvent(pointer('pointerdown', { button: 0 }))
    expect(view.panning.value).toBe(false)
  })

  it('removes its window listeners when unmounted in the middle of a pan', () => {
    mount()
    const vp = document.querySelector('.vp')
    vp.dispatchEvent(pointer('pointerdown', { button: 1, clientX: 100, clientY: 100 }))
    app.unmount()
    app = null
    expect(view.panning.value).toBe(false)
    window.dispatchEvent(pointer('pointermove', { clientX: 40, clientY: 100 }))
    expect(vp.scrollLeft).toBe(0)
  })
})
