import { describe, it, expect } from 'vitest'
import {
  normalizeTemplate,
  toSchemaV2,
  createDefaultTemplate,
  isFieldKey,
  scopeToV2,
  scopeFromV2,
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
    expect(tpl.scope).toBe('national')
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
    expect(tpl.scope).toBe('region')
  })

  it('keeps the library id and tab of a template of the interface (opened in the editor, reloaded)', () => {
    const tpl = normalizeTemplate({ schemaVersion: 2, id: 's4', scope: 'national', label: { width: 10, height: 10 }, elements: [] })
    expect(tpl.id).toBe('s4')
    expect(tpl.scope).toBe('national')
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
    expect(back.scope).toBe('national')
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

  it('maps the scopes of the interface and of the API both ways', () => {
    for (const s of ['national', 'region', 'personal']) expect(scopeFromV2(scopeToV2(s))).toBe(s)
    expect(scopeToV2('file')).toBe('user')
    expect(scopeFromV2('unknown')).toBe('personal')
  })

  it('creates a default template without the parts whose key is missing', () => {
    const full = createDefaultTemplate()
    const partial = createDefaultTemplate({ table: 'ca_objects', keys: { idno: 'ca_objects.idno' } })
    expect(full.elements.length).toBe(5)
    expect(partial.elements.map((e) => e.type)).toEqual(['text', 'rect'])
    expect(partial.table).toBe('ca_objects')
  })
})
