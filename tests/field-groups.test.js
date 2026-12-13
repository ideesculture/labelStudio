// Groups of fields of the configuration screen (composables/useFieldGroups.js): building, renaming, merging,
// moving groups and fields, list sent to FieldsSave.
import { describe, it, expect, beforeEach } from 'vitest'
import { useFieldGroups } from '../src/composables/useFieldGroups.js'

const field = (key, rank, group, extra = {}) => ({ key, label: key, rank, group, enabled: true, kind: 'bundle', bundle: key, source: 'default', ...extra })
let fg
const names = () => fg.groups.value.map((g) => g.name)
const keys = (i) => fg.groups.value[i].fields.map((f) => f.key)

beforeEach(() => {
  fg = useFieldGroups()
  fg.build([field('c', 2, 'Place'), field('a', 0, 'Record'), field('b', 1, 'Record'), field('d', 3, null)])
})

describe('useFieldGroups', () => {
  it('builds the groups in the order of the ranks, fields without group in the default group', () => {
    expect(names()).toEqual(['Record', 'Place'])
    expect(keys(0)).toEqual(['a', 'b', 'd'])
    expect(fg.fields.value.map((f) => f.key)).toEqual(['a', 'b', 'd', 'c'])
    expect(fg.enabledCount.value).toBe(4)
    expect(fg.dirty.value).toBe(false)
  })

  it('keeps the empty groups shown when the fields are built again', () => {
    fg.addGroup()
    fg.build([field('a', 0, 'Record')])
    expect(names()).toEqual(['Record', 'New group'])
  })

  it('adds groups with a free name', () => {
    expect(fg.addGroup().name).toBe('New group')
    expect(fg.addGroup().name).toBe('New group 2')
    expect(fg.dirty.value).toBe(false)
  })

  it('renames a group and its fields, refuses an empty name, merges with a group of the same name', () => {
    fg.renameGroup(fg.groups.value[1], '  ')
    expect(names()).toEqual(['Record', 'Place'])
    expect(fg.dirty.value).toBe(false)
    fg.renameGroup(fg.groups.value[1], 'Storage')
    expect(names()).toEqual(['Record', 'Storage'])
    expect(fg.groups.value[1].fields[0].group).toBe('Storage')
    fg.renameGroup(fg.groups.value[1], 'Record')
    expect(names()).toEqual(['Record'])
    expect(keys(0)).toEqual(['a', 'b', 'd', 'c'])
    expect(fg.fields.value.every((f) => f.group === 'Record')).toBe(true)
    expect(fg.dirty.value).toBe(true)
  })

  it('moves a group within the bounds of the list', () => {
    fg.moveGroup(fg.groups.value[0], -1)
    expect(fg.dirty.value).toBe(false)
    fg.moveGroup(fg.groups.value[0], 1)
    expect(names()).toEqual(['Place', 'Record'])
    expect(fg.dirty.value).toBe(true)
  })

  it('removes a group only when it is empty', () => {
    fg.removeGroup(fg.groups.value[1])
    expect(names()).toEqual(['Record', 'Place'])
    const g = fg.addGroup()
    fg.removeGroup(g)
    expect(names()).toEqual(['Record', 'Place'])
  })

  it('places a field before or after a row, or at the end of a group', () => {
    const [rec, place] = fg.groups.value
    const [a, b, d] = rec.fields
    fg.place(d, rec, a, 'before')
    expect(keys(0)).toEqual(['d', 'a', 'b'])
    fg.place(a, place)
    expect(keys(0)).toEqual(['d', 'b'])
    expect(keys(1)).toEqual(['c', 'a'])
    expect(a.group).toBe('Place')
    fg.place(b, place, place.fields[0], 'after')
    expect(keys(1)).toEqual(['c', 'b', 'a'])
    expect(fg.dirty.value).toBe(true)
  })

  it('steps a field within its group, then to the neighbouring group, and stops at the ends', () => {
    const [rec, place] = fg.groups.value
    const d = rec.fields[2]
    expect(fg.step(d, -1)).toBe(true)
    expect(keys(0)).toEqual(['a', 'd', 'b'])
    expect(fg.step(rec.fields[2], 1)).toBe(true)
    expect(keys(0)).toEqual(['a', 'd'])
    expect(keys(1)).toEqual(['b', 'c'])
    expect(place.fields[0].group).toBe('Place')
    expect(fg.step(place.fields[0], -1)).toBe(true)
    expect(keys(0)).toEqual(['a', 'd', 'b'])
    expect(fg.step(rec.fields[0], -1)).toBe(false)
    expect(fg.step(place.fields[0], 1)).toBe(false)
  })

  it('sends the fields in display order with their group, and the definition of the added fields', () => {
    fg.groups.value[0].fields.push(field('x', 9, 'Record', { source: 'custom', kind: 'template', template: '^x', options: { a: 1 } }))
    fg.moveGroup(fg.groups.value[1], -1)
    expect(fg.toSave()).toEqual([
      { key: 'c', enabled: true, rank: 0, label: 'c', group: 'Place', definition: null },
      { key: 'a', enabled: true, rank: 1, label: 'a', group: 'Record', definition: null },
      { key: 'b', enabled: true, rank: 2, label: 'b', group: 'Record', definition: null },
      { key: 'd', enabled: true, rank: 3, label: 'd', group: 'Record', definition: null },
      { key: 'x', enabled: true, rank: 4, label: 'x', group: 'Record', definition: { kind: 'template', template: '^x', options: { a: 1 } } },
    ])
  })

  it('checks or unchecks a list of fields', () => {
    fg.setAll(fg.groups.value[0].fields, false)
    expect(fg.enabledCount.value).toBe(1)
    expect(fg.dirty.value).toBe(true)
  })
})
