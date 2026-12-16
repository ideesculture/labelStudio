// Status updates the start-up state
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { clearBoot, setBoot } from './helpers.js'

const BOOT = {
  apiBase: '/api',
  csrfToken: 'x',
  user: { id: 5, groups: [] },
  rights: { print: true, editTemplates: false, manageShared: false, configure: true },
  schema: { state: 'absent' },
  engine: { state: 'ok' },
  context: {},
}

beforeEach(() => {
  setBoot(BOOT)
  vi.resetModules()
})

afterEach(() => {
  clearBoot()
})

describe('start-up state', () => {
  it('follows the answers of Status', async () => {
    const { applyStatus } = await import('../src/lib/api.js')
    const { status } = await import('../src/router.js')
    const { spaces, canWrite } = await import('../src/lib/library.js')
    expect(status.schema).toBe('absent')
    expect(spaces.hasGroup).toBe(false)
    applyStatus({
      schema: { state: 'ok' },
      rights: { print: true, editTemplates: true, manageShared: true, configure: true },
      user: { id: 5, groups: [{ id: 3, name: 'North', code: 'N' }] },
    })
    expect(status.schema).toBe('ok')
    expect(status.rights.editTemplates).toBe(true)
    expect(spaces.hasGroup).toBe(true)
    expect(spaces.groupTitle).toBe('My group · North')
    expect(canWrite('group')).toBe(true)
    applyStatus({ engine: { state: 'missing' } })
    expect(status.engine).toBe('missing')
  })
})
