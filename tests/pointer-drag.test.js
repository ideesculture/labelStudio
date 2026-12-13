// Pointer drag of the label canvas (composables/usePointerDrag.js): window listeners only during a drag,
// history paused for the whole drag and always resumed, whatever ends it.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h } from 'vue'

vi.mock('../src/store.js', () => ({ pauseHistory: vi.fn(), resumeHistory: vi.fn() }))

const store = await import('../src/store.js')
const { usePointerDrag } = await import('../src/composables/usePointerDrag.js')

const pointer = (type, o = {}) => new MouseEvent(type, { bubbles: true, cancelable: true, ...o })
let app
let api
let calls

function mount() {
  calls = []
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp({
    setup() {
      api = usePointerDrag({
        onMove: (d, e) => calls.push(['move', d.name, e.clientX]),
        onRelease: (d, e) => calls.push(['release', d.name, e.type]),
        onEnd: (d) => calls.push(['end', d.name]),
      })
      return () => h('div')
    },
  })
  app.mount('#app')
}

beforeEach(() => {
  vi.mocked(store.pauseHistory).mockClear()
  vi.mocked(store.resumeHistory).mockClear()
  mount()
})
afterEach(() => app?.unmount())

describe('usePointerDrag', () => {
  it('follows the pointer during the drag only', () => {
    window.dispatchEvent(pointer('pointermove', { clientX: 1 }))
    api.begin({ name: 'a' })
    window.dispatchEvent(pointer('pointermove', { clientX: 2 }))
    window.dispatchEvent(pointer('pointerup'))
    window.dispatchEvent(pointer('pointermove', { clientX: 3 }))
    expect(calls).toEqual([['move', 'a', 2], ['release', 'a', 'pointerup'], ['end', 'a']])
  })

  it('pauses the history for the whole drag when asked, and resumes it at the end', () => {
    api.begin({ name: 'a' }, { pausesHistory: true })
    expect(store.pauseHistory).toHaveBeenCalledTimes(1)
    expect(store.resumeHistory).not.toHaveBeenCalled()
    window.dispatchEvent(pointer('pointerup'))
    expect(store.resumeHistory).toHaveBeenCalledTimes(1)
  })

  it('leaves the history alone otherwise', () => {
    api.begin({ name: 'a' })
    window.dispatchEvent(pointer('pointerup'))
    expect(store.pauseHistory).not.toHaveBeenCalled()
    expect(store.resumeHistory).not.toHaveBeenCalled()
  })

  it('ends the drag on pointercancel', () => {
    api.begin({ name: 'a' }, { pausesHistory: true })
    window.dispatchEvent(pointer('pointercancel'))
    expect(calls).toEqual([['release', 'a', 'pointercancel'], ['end', 'a']])
    expect(store.resumeHistory).toHaveBeenCalledTimes(1)
  })

  it('ends a drag whose release was never received before starting another', () => {
    api.begin({ name: 'a' }, { pausesHistory: true })
    api.begin({ name: 'b' }, { pausesHistory: true })
    window.dispatchEvent(pointer('pointerup'))
    expect(calls).toEqual([['end', 'a'], ['release', 'b', 'pointerup'], ['end', 'b']])
    expect(store.pauseHistory).toHaveBeenCalledTimes(2)
    expect(store.resumeHistory).toHaveBeenCalledTimes(2)
  })

  it('ends the drag when the component is unmounted', () => {
    api.begin({ name: 'a' }, { pausesHistory: true })
    app.unmount()
    app = null
    window.dispatchEvent(pointer('pointermove', { clientX: 5 }))
    expect(calls).toEqual([['end', 'a']])
    expect(store.resumeHistory).toHaveBeenCalledTimes(1)
  })

  it('removes from the window every listener it added', () => {
    const add = vi.spyOn(window, 'addEventListener')
    const remove = vi.spyOn(window, 'removeEventListener')
    api.begin({ name: 'a' })
    window.dispatchEvent(pointer('pointerup'))
    const added = add.mock.calls.filter(([type]) => type.startsWith('pointer'))
    expect(added.map(([type]) => type)).toEqual(['pointermove', 'pointerup', 'pointercancel'])
    for (const [type, fn] of added) expect(remove).toHaveBeenCalledWith(type, fn)
    add.mockRestore()
    remove.mockRestore()
  })

  it('does nothing when ended without a drag', () => {
    api.end()
    expect(calls).toEqual([])
    expect(store.resumeHistory).not.toHaveBeenCalled()
  })
})
