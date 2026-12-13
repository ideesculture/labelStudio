// "Unsaved changes" test of the editor (editor/document.js, dirty): every change is seen, images included,
// and the template is clean again once saved or brought back to the saved version; the embedded images
// (base64) are not serialized at every change.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

let store
let lib
const SRC = 'data:image/jpeg;base64,' + 'A'.repeat(300)
const image = (id, src = SRC) => ({ id, name: id + '.jpg', src, width: 40, height: 30 })

// A personal template with one image, saved in the library (demo storage), then opened in the editor
async function openSaved() {
  const tpl = (await import('../src/lib/template.js')).createDefaultTemplate()
  tpl.name = 'With an image'
  tpl.images = [image('i1')]
  tpl.elements = [{ id: 'e1', type: 'image', imageId: 'i1', x: 1, y: 1, w: 10, h: 8 }]
  const entry = await lib.saveToLibrary(tpl, 'personal')
  store.openTemplate(entry.template)
}

beforeEach(async () => {
  localStorage.clear()
  vi.resetModules()
  store = await import('../src/store.js')
  lib = await import('../src/lib/library.js')
  ;(await import('../src/editor/history.js')).initHistory()
  await openSaved()
})

afterEach(() => vi.restoreAllMocks())

describe('dirty', () => {
  it('is false for a template just opened from the library', () => {
    expect(store.dirty.value).toBe(false)
  })

  it('is true for a new template, never saved', () => {
    store.openTemplate(store.state.template, { asNew: true })
    expect(store.dirty.value).toBe(true)
  })

  it('sees an image added, and is false again once it is removed', () => {
    const img = store.registerImage({ name: 'b.jpg', src: SRC + 'B', width: 10, height: 10 })
    expect(store.dirty.value).toBe(true)
    store.removeImage(img.id)
    expect(store.dirty.value).toBe(false)
  })

  it('sees an image replaced by another content under the same id', () => {
    store.state.template.images[0] = image('i1', SRC + 'C')
    expect(store.dirty.value).toBe(true)
    store.state.template.images[0] = image('i1')
    expect(store.dirty.value).toBe(false)
  })

  it('sees a change of the other properties of an image', () => {
    store.state.template.images[0].name = 'renamed.jpg'
    expect(store.dirty.value).toBe(true)
  })

  it('sees a change of an element, and the removal of the image list', () => {
    store.state.template.elements[0].x = 5
    expect(store.dirty.value).toBe(true)
    store.state.template.elements[0].x = 1
    expect(store.dirty.value).toBe(false)
    store.state.template.images = undefined
    expect(store.dirty.value).toBe(true)
  })

  it('is false after an undo back to the saved version', () => {
    store.state.template.elements[0].x = 5
    store.removeImage('i1')
    store.checkpoint()
    expect(store.dirty.value).toBe(true)
    store.undo()
    expect(store.state.template.images).toHaveLength(1)
    expect(store.dirty.value).toBe(false)
  })

  it('is false after saving in place, and true again after a change', async () => {
    store.registerImage({ name: 'b.jpg', src: SRC + 'B', width: 10, height: 10 })
    expect(store.dirty.value).toBe(true)
    expect(await store.saveCurrent()).toBe(true)
    expect(store.dirty.value).toBe(false)
    store.state.template.images[1].width = 11
    expect(store.dirty.value).toBe(true)
  })

  it('does not serialize the image content to compare', () => {
    const stringify = vi.spyOn(JSON, 'stringify')
    store.state.template.elements[0].x = 5
    expect(store.dirty.value).toBe(true)
    expect(stringify.mock.calls.some(([v]) => typeof v === 'string' && v.startsWith('data:image'))).toBe(false)
  })
})
