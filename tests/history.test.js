// Undo history of the editor (editor/history.js): steps, grouping of close changes, pause during a drag,
// limit, draft written at every step.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'

let h // editor/history.js
let state
let elements // editor/elements.js

beforeEach(async () => {
  localStorage.clear()
  vi.resetModules()
  ;({ state } = await import('../src/editor/state.js'))
  h = await import('../src/editor/history.js')
  elements = await import('../src/editor/elements.js')
  state.template.images = []
  state.template.elements = []
  state.template.label.width = 70
  h.initHistory()
})

afterEach(() => {
  vi.useRealTimers()
})

const width = () => state.template.label.width
const draft = () => JSON.parse(localStorage.getItem('labelstudio.template.v1'))

describe('editor history', () => {
  it('starts empty from the template in place', () => {
    expect(h.history).toEqual({ canUndo: false, canRedo: false })
    h.checkpoint()
    expect(h.history.canUndo).toBe(false)
  })

  it('undoes and redoes a step, and writes the draft at every step', () => {
    state.template.label.width = 50
    h.checkpoint()
    expect(h.history).toEqual({ canUndo: true, canRedo: false })
    expect(draft().label.width).toBe(50)
    h.undo()
    expect(width()).toBe(70)
    expect(draft().label.width).toBe(70)
    expect(h.history).toEqual({ canUndo: false, canRedo: true })
    h.redo()
    expect(width()).toBe(50)
    expect(h.history.canRedo).toBe(false)
  })

  it('drops the redo steps after a new change', () => {
    state.template.label.width = 50
    h.checkpoint()
    h.undo()
    state.template.label.width = 60
    h.checkpoint()
    expect(h.history.canRedo).toBe(false)
  })

  it('makes a single step of changes closer together than the delay', async () => {
    vi.useFakeTimers()
    state.template.label.width = 50
    await nextTick()
    vi.advanceTimersByTime(100)
    state.template.label.width = 40
    await nextTick()
    vi.advanceTimersByTime(400)
    expect(h.history.canUndo).toBe(true)
    h.undo()
    expect(width()).toBe(70)
    expect(h.history.canUndo).toBe(false)
  })

  it('records nothing while paused, and one step when resumed', async () => {
    vi.useFakeTimers()
    h.pauseHistory()
    state.template.label.width = 50
    await nextTick()
    vi.advanceTimersByTime(1000)
    expect(h.history.canUndo).toBe(false)
    h.resumeHistory()
    expect(h.history.canUndo).toBe(true)
    h.undo()
    expect(width()).toBe(70)
  })

  it('keeps the last 200 steps', () => {
    for (let i = 1; i <= 210; i++) {
      state.template.label.width = 100 + i
      h.checkpoint()
    }
    let n = 0
    while (h.history.canUndo) {
      h.undo()
      n++
    }
    expect(n).toBe(200)
    expect(width()).toBe(110)
  })

  it('removes from the selection the elements an undo takes away', () => {
    state.template.elements = [{ id: 'a', type: 'rect', x: 0, y: 0, w: 1, h: 1 }]
    h.checkpoint()
    state.ui.selected = ['a']
    h.undo()
    expect(state.ui.selected).toEqual([])
  })

  it('starts a new history on reset', () => {
    state.template.label.width = 50
    h.checkpoint()
    h.resetHistory()
    expect(h.history).toEqual({ canUndo: false, canRedo: false })
    expect(draft().label.width).toBe(50)
  })

  describe('with images', () => {
    const SRC = 'data:image/jpeg;base64,' + 'A'.repeat(300)
    const addImage = (name = 'a.jpg', src = SRC) => {
      const img = elements.registerImage({ name, src, width: 40, height: 30 })
      elements.addImage(img.id)
      return img
    }

    it('undoes and redoes the addition of an image and of its element', () => {
      const img = addImage()
      h.checkpoint()
      expect(state.template.elements).toHaveLength(1)
      h.undo()
      expect(state.template.images).toEqual([])
      expect(state.template.elements).toEqual([])
      expect(draft().images).toEqual([])
      h.redo()
      expect(state.template.images).toEqual([img])
      expect(state.template.elements[0].imageId).toBe(img.id)
      expect(draft().images[0].src).toBe(SRC)
    })

    it('undoes the removal of an image and of its occurrences', () => {
      const img = addImage()
      h.checkpoint()
      elements.removeImage(img.id)
      h.checkpoint()
      expect(state.template.images).toEqual([])
      expect(state.template.elements).toEqual([])
      h.undo()
      expect(state.template.images).toEqual([img])
      expect(state.template.elements[0].imageId).toBe(img.id)
    })

    it('keeps every step as it was, whatever is changed in place afterwards', () => {
      const first = { ...addImage('first.jpg') }
      h.checkpoint()
      state.template.images[0].name = 'second.jpg'
      h.checkpoint()
      state.template.label.width = 50
      h.checkpoint()
      h.undo()
      h.undo()
      expect(state.template.images[0].name).toBe('first.jpg')
      // the image restored by undo is a copy: changing it leaves the step alone
      state.template.images[0].name = 'changed in place'
      h.redo()
      h.undo()
      expect(state.template.images[0]).toEqual(first)
    })

    it('does not read the images back from text when undoing a change of another kind', () => {
      addImage()
      h.checkpoint()
      state.template.label.width = 50
      h.checkpoint()
      const parse = vi.spyOn(JSON, 'parse')
      h.undo()
      expect(width()).toBe(70)
      expect(state.template.images[0].src).toBe(SRC)
      expect(parse.mock.calls.some(([s]) => String(s).includes(SRC))).toBe(false)
      parse.mockRestore()
    })
  })
})
