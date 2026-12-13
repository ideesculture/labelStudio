// Resizing of an element by its handles (lib/resize.js): proportions, QR codes kept square, minimum sizes.
import { describe, it, expect } from 'vitest'
import { resizeBox } from '../src/lib/resize.js'

const box = (x, y, w, h) => ({ x, y, w, h })

describe('lib/resize resizeBox', () => {
  it('moves only the edges of the handle for a text box', () => {
    expect(resizeBox(box(10, 10, 20, 10), 'se', 5, 2, { type: 'text' })).toMatchObject(box(10, 10, 25, 12))
    expect(resizeBox(box(10, 10, 20, 10), 'w', -4, 9, { type: 'text' })).toMatchObject(box(6, 10, 24, 10))
    expect(resizeBox(box(10, 10, 20, 10), 'n', 0, 3, { type: 'rect' })).toMatchObject(box(10, 13, 20, 7))
  })

  it('keeps a QR code square with a side handle, centred on its original box', () => {
    expect(resizeBox(box(10, 10, 20, 20), 'e', 6, 0, { type: 'qr' })).toMatchObject(box(10, 7, 26, 26))
    expect(resizeBox(box(10, 10, 20, 20), 's', 0, -4, { type: 'qr' })).toMatchObject(box(12, 10, 16, 16))
  })

  it('keeps a QR code square with a corner handle, even with Shift held', () => {
    const r = resizeBox(box(10, 10, 20, 20), 'se', 8, 2, { type: 'qr', shift: true })
    expect(r).toMatchObject(box(10, 10, 28, 28))
    const nw = resizeBox(box(10, 10, 20, 20), 'nw', 3, -5, { type: 'qr' })
    expect(nw.w).toBe(nw.h)
    expect(nw.x + nw.w).toBe(30)
    expect(nw.y + nw.h).toBe(30)
  })

  it('makes square a QR code whose start box is not square', () => {
    expect(resizeBox(box(10, 10, 20, 10), 'e', 6, 0, { type: 'qr' })).toMatchObject(box(10, 2, 26, 26))
    expect(resizeBox(box(10, 10, 20, 10), 'se', 8, 2, { type: 'qr' })).toMatchObject(box(10, 10, 28, 28))
  })

  it('keeps the proportions of an image, unless Shift is held', () => {
    expect(resizeBox(box(0, 0, 20, 10), 'se', 10, 0, { type: 'image' })).toMatchObject(box(0, 0, 30, 15))
    expect(resizeBox(box(0, 0, 20, 10), 'se', 10, 0, { type: 'image', shift: true })).toMatchObject(box(0, 0, 30, 10))
    expect(resizeBox(box(0, 0, 20, 10), 'e', 10, 0, { type: 'image' })).toMatchObject(box(0, -2.5, 30, 15))
  })

  it('keeps the proportions of other elements while Shift is held', () => {
    expect(resizeBox(box(0, 0, 20, 10), 'se', 10, 0, { type: 'rect', shift: true })).toMatchObject(box(0, 0, 30, 15))
  })

  it('never goes under the minimum size, from the side of the handle', () => {
    expect(resizeBox(box(10, 10, 20, 10), 'e', -30, 0, { type: 'text' })).toMatchObject(box(10, 10, 1, 10))
    expect(resizeBox(box(10, 10, 20, 10), 'w', 30, 0, { type: 'text' })).toMatchObject(box(29, 10, 1, 10))
    expect(resizeBox(box(10, 10, 20, 0.2), 's', 0, -5, { type: 'line' })).toMatchObject({ h: 0.2 })
  })

  it('snaps the moved edges and reports the guides reached', () => {
    const snap = (v, axis) => (axis === 'x' && Math.abs(v - 35) < 1 ? { v: 35, guide: 35 } : { v, guide: null })
    const r = resizeBox(box(10, 10, 20, 10), 'se', 4.6, 1, { type: 'text', snap })
    expect(r).toMatchObject(box(10, 10, 25, 11))
    expect(r.guides).toEqual([{ axis: 'x', pos: 35 }])
  })

  it('rounds the box to 0.01 mm', () => {
    expect(resizeBox(box(0, 0, 10, 10), 'e', 1 / 3, 0, { type: 'text' }).w).toBe(10.33)
  })
})
