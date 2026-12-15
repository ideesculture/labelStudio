import { describe, it, expect } from 'vitest'
import {
  normalizeTemplate,
  toSchemaV2,
  createDefaultTemplate,
  isFieldKey,
  apiScope,
  readScope,
  DEFAULT_LABEL,
} from '../src/lib/template.js'

const v1 = () => ({
  version: 1,
  id: 'm1',
  scope: 'national',
  name: 'Container',
  label: { width: 50, height: 30 },
  elements: [
    { id: 'a', type: 'text', source: 'op_nom', x: 1, y: 2, w: 20, h: 5, rotation: 45, style: { size: 9 } },
    { id: 'b', type: 'qr', source: 'ct_id', x: 30, y: 2, w: 14, h: 14, extra: 'dropped on export' },
    { id: 'c', type: 'line', source: 'op_nom', x: 0, y: 20, w: 50, h: 1 },
  ],
  sheet: { paper: 'A5', margins: { top: 3 }, records: [0, 2], start: 4 },
})

describe('lib/template normalizeTemplate', () => {
  it('rejects something that is not a template', () => {
    expect(() => normalizeTemplate(null)).toThrow()
    expect(() => normalizeTemplate({ elements: [] })).toThrow()
  })

  it('fills the missing properties of a version 1 template', () => {
    const tpl = normalizeTemplate(v1())
    expect(tpl.schemaVersion).toBe(2)
    expect(tpl.id).toBe('m1')
    // version 1 files of the first release carry the old scope names: read under the API names
    expect(tpl.scope).toBe('global')
    expect(tpl.label).toEqual({ ...DEFAULT_LABEL, width: 50, height: 30 })
    expect(tpl.sheet.margins).toEqual({ top: 3, right: 0, bottom: 0.5, left: 0 })
    expect(tpl.sheet.paper).toBe('A5')
    expect(tpl.elements[0].style.size).toBe(9)
    expect(tpl.elements[0].style.font).toBe('arial')
    expect(tpl.types).toEqual([])
    expect(tpl.fields).toEqual({})
  })

  it('only keeps right-angle rotations', () => {
    const raw = v1()
    raw.elements[1].rotation = 90
    const tpl = normalizeTemplate(raw)
    expect(tpl.elements[0].rotation).toBe(0)
    expect(tpl.elements[1].rotation).toBe(90)
  })

  it('reads the API scope of a version 2 file, without library id', () => {
    const tpl = normalizeTemplate({ schemaVersion: 2, scope: 'group', label: { width: 10, height: 10 }, elements: [] })
    expect(tpl.id).toBeNull()
    expect(tpl.scope).toBe('group')
  })

  it('keeps the library id and tab of a template of the interface (opened in the editor, reloaded)', () => {
    const tpl = normalizeTemplate({ schemaVersion: 2, id: 's4', scope: 'global', label: { width: 10, height: 10 }, elements: [] })
    expect(tpl.id).toBe('s4')
    expect(tpl.scope).toBe('global')
    expect(normalizeTemplate({ schemaVersion: 2, id: 'm1', scope: 'file', label: { width: 10, height: 10 }, elements: [] }).scope).toBe('file')
  })

  it('keeps only string types and valid images', () => {
    const tpl = normalizeTemplate({ label: {}, types: ['a', 3, 'b'], images: [{ id: 'i', src: 'data:' }, { id: 'j' }, null] })
    expect(tpl.types).toEqual(['a', 'b'])
    expect(tpl.images).toEqual([{ id: 'i', src: 'data:' }])
  })
})

describe('lib/template toSchemaV2', () => {
  it('writes the API scope and resets the print settings of the session', () => {
    const out = toSchemaV2(normalizeTemplate(v1()))
    expect(out.schemaVersion).toBe(2)
    expect(out.scope).toBe('global')
    expect(out.sheet.records).toBeNull()
    expect(out.sheet.start).toBe(0)
    expect('id' in out).toBe(false)
  })

  it('turns demo keys into t_ fields marked demo, and drops unknown element properties', () => {
    const out = toSchemaV2(normalizeTemplate(v1()))
    const [text, qr, line] = out.elements
    expect(text.source).toBe('t_op_nom')
    expect(qr.source).toBe('t_ct_id')
    expect(out.fields.t_ct_id.template).toBe('demo:ct_id')
    expect('extra' in qr).toBe(false)
    expect(line.source).toBeNull()
  })

  it('copies the definitions of real catalogue fields', () => {
    const def = { label: 'Number', kind: 'bundle', bundle: 'ca_objects.idno' }
    const tpl = normalizeTemplate({
      label: { width: 50, height: 30 },
      fields: { 'ca_objects.idno': def, unused: { label: 'x' } },
      elements: [
        { type: 'text', source: 'ca_objects.idno' },
        { type: 'text', source: 'free', text: 'Hello' },
      ],
    })
    const out = toSchemaV2(tpl)
    expect(out.fields).toEqual({ 'ca_objects.idno': def })
  })

  it('goes back to the same template through normalizeTemplate (round trip v1 -> v2 -> interface)', () => {
    const tpl = normalizeTemplate(v1())
    const back = normalizeTemplate(toSchemaV2(tpl))
    expect(back.elements.map((e) => e.source)).toEqual(['op_nom', 'ct_id', null])
    expect(back.fields).toEqual({})
    expect(back.label).toEqual(tpl.label)
    expect(back.elements.map(({ x, y, w, h }) => ({ x, y, w, h }))).toEqual(tpl.elements.map(({ x, y, w, h }) => ({ x, y, w, h })))
    expect(back.scope).toBe('global')
  })
})

describe('lib/template helpers', () => {
  it('recognises field keys of the schema', () => {
    expect(isFieldKey('ca_objects.idno')).toBe(true)
    expect(isFieldKey('ca_objects.preferred_labels.name')).toBe(true)
    expect(isFieldKey('t_emplacement')).toBe(true)
    expect(isFieldKey('op_nom')).toBe(false)
    expect(isFieldKey('ca_objects')).toBe(false)
    expect(isFieldKey(null)).toBe(false)
  })

  it('uses the scopes of the API, file and unknown scopes sent as user', () => {
    for (const s of ['global', 'group', 'user']) expect(readScope(apiScope(s))).toBe(s)
    expect(apiScope('file')).toBe('user')
    expect(apiScope('unknown')).toBe('user')
    expect(readScope('file')).toBe('file')
    expect(readScope('unknown')).toBeNull()
  })

  it('creates a default template without the parts whose key is missing', () => {
    const full = createDefaultTemplate()
    const partial = createDefaultTemplate({ table: 'ca_objects', keys: { idno: 'ca_objects.idno' } })
    expect(full.elements.length).toBe(5)
    expect(partial.elements.map((e) => e.type)).toEqual(['text', 'rect'])
    expect(partial.table).toBe('ca_objects')
  })
})

describe('lib/template normalizeTemplate numbers', () => {
  const handEdited = () => ({
    name: 'Edited by hand',
    label: { width: 'wide', height: -5, radius: null, safety: '1.5' },
    elements: [
      { id: 'a', type: 'text', source: 'free', x: 'NaN', y: Infinity, w: '12.5', h: null, style: { size: 'big', lineHeight: '', weight: 700 } },
      { id: 'b', type: 'rect', x: 3, y: 4, w: 10, h: 6, shape: { strokeWidth: -Infinity } },
    ],
    sheet: { cols: 'three', rows: 4, copies: NaN, margins: { top: '2', left: {} }, gap: { h: 'x' }, custom: { w: Infinity } },
  })
  const finiteNumbers = (obj) => Object.values(obj).filter((v) => typeof v === 'number').every(Number.isFinite)

  it('replaces numbers that are not finite by their default value', () => {
    const tpl = normalizeTemplate(handEdited())
    const [a, b] = tpl.elements
    expect(a).toMatchObject({ x: 0, y: 0, w: 12.5, h: 5 })
    expect(a.style).toMatchObject({ size: 8, lineHeight: 1.15, weight: 700 })
    expect(b).toMatchObject({ x: 3, y: 4, w: 10, h: 6 })
    expect(b.shape.strokeWidth).toBe(0.3)
    expect(tpl.sheet).toMatchObject({ cols: 3, rows: 4, copies: 1, records: null })
    expect(tpl.sheet.margins).toEqual({ top: 2, right: 0, bottom: 0.5, left: 0 })
    expect(tpl.sheet.gap).toEqual({ h: 0, v: 0 })
    expect(tpl.sheet.custom).toEqual({ w: 210, h: 297 })
  })

  it('keeps the label size positive', () => {
    const { label } = normalizeTemplate(handEdited())
    expect(label).toMatchObject({ width: DEFAULT_LABEL.width, height: DEFAULT_LABEL.height, radius: 0, safety: 1.5 })
  })

  it('leaves no NaN nor Infinity anywhere in the numbers', () => {
    const tpl = normalizeTemplate(handEdited())
    for (const obj of [tpl.label, tpl.sheet, tpl.sheet.margins, tpl.sheet.gap, tpl.sheet.custom]) expect(finiteNumbers(obj)).toBe(true)
    for (const el of tpl.elements) for (const obj of [el, el.style, el.shape]) expect(finiteNumbers(obj)).toBe(true)
  })

  it('keeps valid numbers as they are', () => {
    const tpl = normalizeTemplate(v1())
    expect(tpl.label).toMatchObject({ width: 50, height: 30 })
    expect(tpl.elements[0]).toMatchObject({ x: 1, y: 2, w: 20, h: 5 })
    expect(tpl.elements[0].style.size).toBe(9)
    expect(tpl.sheet).toMatchObject({ start: 4, records: [0, 2] })
    expect(tpl.sheet.margins.top).toBe(3)
  })
})

describe('lib/template normalizeTemplate against the server schema', () => {
  it('replaces element sizes of 0 or less, and keeps x, y and stroke widths of 0 or less', () => {
    const tpl = normalizeTemplate({
      label: { width: 50, height: 30 },
      elements: [
        { id: 'a', type: 'rect', x: -2, y: 0, w: 0, h: -4, shape: { strokeWidth: 0 } },
        { id: 'b', type: 'text', source: 'free', x: 1, y: 1, w: '-1', h: '0' },
      ],
      sheet: { margins: { top: 0, left: 0 } },
    })
    expect(tpl.elements[0]).toMatchObject({ x: -2, y: 0, w: 20, h: 5 })
    expect(tpl.elements[0].shape.strokeWidth).toBe(0)
    expect(tpl.elements[1]).toMatchObject({ w: 20, h: 5 })
    expect(tpl.sheet.margins).toMatchObject({ top: 0, left: 0 })
  })

  it('reads numeric strings in plain decimal notation only', () => {
    const el = (x) => normalizeTemplate({ label: { width: 50, height: 30 }, elements: [{ id: 'a', type: 'text', source: 'free', x, y: 0, w: 5, h: 5 }] }).elements[0].x
    expect(el('12.5')).toBe(12.5)
    expect(el(' -3 ')).toBe(-3)
    for (const text of ['0x10', '1e3', '', ' ', '12,5', '1.2.3', '+4', 'Infinity', '.5']) expect(el(text)).toBe(0)
  })

  it('keeps the pixel size of an image only when it is positive', () => {
    const src = 'data:image/jpeg;base64,AAAA'
    const { images } = normalizeTemplate({
      label: { width: 50, height: 30 },
      images: [
        { id: 'ok', src, width: 120, height: '80' },
        { id: 'bad', src, width: 0, height: 'NaN' },
        { id: 'none', src },
      ],
    })
    expect(images[0]).toEqual({ id: 'ok', src, width: 120, height: 80 })
    expect(images[1]).toEqual({ id: 'bad', src })
    expect(images[2]).toEqual({ id: 'none', src })
  })

  it('leaves a valid template unchanged', () => {
    const valid = toSchemaV2(normalizeTemplate(v1()))
    valid.images = [{ id: 'img1', name: 'logo.jpg', src: 'data:image/jpeg;base64,AAAA', width: 40, height: 20 }]
    valid.elements[2] = { ...valid.elements[2], x: -1, y: 0, shape: { ...valid.elements[2].shape, strokeWidth: 0 } }
    const again = toSchemaV2(normalizeTemplate(JSON.parse(JSON.stringify(valid))))
    expect(JSON.stringify(again)).toBe(JSON.stringify(valid))
  })
})
