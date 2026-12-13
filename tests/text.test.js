import { describe, it, expect } from 'vitest'
import { norm, firstFreeName } from '../src/lib/text.js'
import { uniqueName, library } from '../src/lib/library.js'

describe('lib/text', () => {
  it('compares texts without case or accents', () => {
    expect(norm('Écrin Mobilier')).toBe('ecrin mobilier')
    expect(norm('ça')).toBe(norm('CA'))
  })

  it('finds the first free name, in the format given', () => {
    expect(firstFreeName('Group', new Set())).toBe('Group')
    expect(firstFreeName('Group', new Set(['Group', 'Group (2)']))).toBe('Group (3)')
    expect(firstFreeName('Group', new Set(['Group', 'Group 2']), (b, n) => b + ' ' + n)).toBe('Group 3')
    expect(firstFreeName('A', (name) => name === 'A')).toBe('A (2)')
  })

  it('gives library names in the “name (n)” format', () => {
    library.items = [{ id: 'a', name: 'Box' }, { id: 'b', name: 'Box (2)' }]
    expect(uniqueName('Box')).toBe('Box (3)')
    expect(uniqueName('Shelf')).toBe('Shelf')
    library.items = []
  })
})
