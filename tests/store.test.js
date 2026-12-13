import { describe, it, expect, beforeEach } from 'vitest'
import { state, canon, align, distribute, reorder, bbox, openTemplate, saveAs, renameCurrent, dirty } from '../src/store.js'
import { createDefaultTemplate } from '../src/lib/template.js'
import { saveToLibrary, getEntry } from '../src/lib/library.js'

const el = (id, x, y, w, h, extra = {}) => ({ id, type: 'rect', x, y, w, h, locked: false, hidden: false, ...extra })

beforeEach(() => {
  state.template.label.width = 100
  state.template.label.height = 50
  state.template.elements = []
  state.ui.selected = []
})

describe('store canon', () => {
  it('does not depend on the order of the keys', () => {
    expect(canon({ a: 1, b: { c: 2, d: [1, 2] } })).toBe(canon({ b: { d: [1, 2], c: 2 }, a: 1 }))
  })

  it('keeps the order of arrays and writes missing values as null', () => {
    expect(canon([1, 2])).not.toBe(canon([2, 1]))
    expect(canon({ a: undefined })).toBe('{"a":null}')
    expect(canon('x')).toBe('"x"')
  })
})

describe('store element actions', () => {
  it('computes the bounding box of elements', () => {
    expect(bbox([el('a', 10, 5, 10, 10), el('b', 30, 20, 5, 5)])).toEqual({ x: 10, y: 5, w: 25, h: 20 })
    expect(bbox([])).toBeNull()
  })

  it('aligns a single element to the label', () => {
    state.template.elements = [el('a', 10, 10, 20, 10)]
    state.ui.selected = ['a']
    align('right')
    expect(state.template.elements[0].x).toBe(80)
    align('vcenter')
    expect(state.template.elements[0].y).toBe(20)
  })

  it('aligns several elements to their bounding box, locked ones excepted', () => {
    state.template.elements = [el('a', 10, 0, 10, 5), el('b', 40, 0, 20, 5), el('c', 70, 0, 5, 5, { locked: true })]
    state.ui.selected = ['a', 'b', 'c']
    align('left')
    expect(state.template.elements.map((e) => e.x)).toEqual([10, 10, 70])
    align('hcenter')
    expect(state.template.elements.map((e) => e.x)).toEqual([15, 10, 70])
  })

  it('distributes three elements evenly', () => {
    state.template.elements = [el('a', 0, 0, 10, 5), el('b', 15, 0, 10, 5), el('c', 90, 0, 10, 5)]
    state.ui.selected = ['a', 'b', 'c']
    distribute('x')
    expect(state.template.elements.map((e) => e.x)).toEqual([0, 45, 90])
  })

  it('needs three elements to distribute', () => {
    state.template.elements = [el('a', 0, 0, 10, 5), el('b', 15, 0, 10, 5)]
    state.ui.selected = ['a', 'b']
    distribute('x')
    expect(state.template.elements.map((e) => e.x)).toEqual([0, 15])
  })

  it('changes the stacking order', () => {
    const ids = () => state.template.elements.map((e) => e.id)
    state.template.elements = ['a', 'b', 'c', 'd'].map((id) => el(id, 0, 0, 1, 1))
    state.ui.selected = ['b']
    reorder('up')
    expect(ids()).toEqual(['a', 'c', 'b', 'd'])
    reorder('down')
    expect(ids()).toEqual(['a', 'b', 'c', 'd'])
    reorder('front')
    expect(ids()).toEqual(['a', 'c', 'd', 'b'])
    reorder('back')
    expect(ids()).toEqual(['b', 'a', 'c', 'd'])
    state.ui.selected = ['a', 'd']
    reorder('up')
    expect(ids()).toEqual(['b', 'c', 'a', 'd'])
  })
})

describe('store library documents (demo storage)', () => {
  // A personal template saved in the library, then opened in the editor
  async function openSaved(name) {
    const tpl = createDefaultTemplate()
    tpl.name = name
    const entry = await saveToLibrary(tpl, 'personal')
    openTemplate(entry.template)
    return entry.id
  }

  it('leaves the open template untouched when “save as” fails', async () => {
    const id = await openSaved('Original')
    // demo without the administrator switch: the shared spaces are read-only
    await expect(saveAs('Copy', 'national')).rejects.toThrow()
    expect(state.template.name).toBe('Original')
    expect(state.template.id).toBe(id)
    expect(state.template.scope).toBe('personal')
  })

  it('renames the stored template without saving the content being edited', async () => {
    const id = await openSaved('Before')
    state.template.label.width = 42
    expect(dirty.value).toBe(true)
    await renameCurrent('After')
    expect(state.template.name).toBe('After')
    expect(getEntry(id).name).toBe('After')
    expect(getEntry(id).template.label.width).toBe(70)
    expect(dirty.value).toBe(true)
    const stored = JSON.parse(localStorage.getItem('labelstudio.library.v1')).find((e) => e.id === id)
    expect(stored.name).toBe('After')
    expect(stored.template.label.width).toBe(70)
  })

  it('keeps a clean template clean after a rename', async () => {
    await openSaved('Clean')
    expect(dirty.value).toBe(false)
    await renameCurrent('Clean, renamed')
    expect(dirty.value).toBe(false)
  })

  it('only changes the name of a template that is not in the library', async () => {
    openTemplate(createDefaultTemplate(), { asNew: true })
    await renameCurrent('Draft')
    expect(state.template.name).toBe('Draft')
    expect(state.template.id).toBeNull()
  })
})
