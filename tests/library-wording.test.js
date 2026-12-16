// Plugin build opened without LABELSTUDIO_BOOT: the library falls back on the generic vocabulary
import { describe, it, expect, vi } from 'vitest'

vi.mock('../src/data/demo.js', () => import('../src/data/demo.greffon.js'))

describe('lib/library without the plugin API nor the demo', () => {
  it('uses the generic vocabulary', async () => {
    const { spaces, SCOPES } = await import('../src/lib/library.js')
    expect(spaces.wording.all).toBe('Whole database')
    expect(spaces.groupTitle).toBe('My group')
    expect(spaces.groupDetail).toBe('All members of the group')
    expect(spaces.sharedNames).toBe('group, whole database')
    expect(SCOPES.group.label).toBe('My group')
  })
})
