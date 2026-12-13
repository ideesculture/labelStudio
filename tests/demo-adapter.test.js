// Demonstration modules and their counterparts of the plugin build (vite.config.js): same exports (functions or values),
// and nothing from the demonstration in the counterparts.
import { describe, it, expect } from 'vitest'

const PAIRS = ['context', 'demo', 'examples']
const kinds = (m) => Object.fromEntries(Object.keys(m).sort().map((k) => [k, typeof m[k] === 'function' ? 'function' : 'value']))

describe('demonstration adapter', () => {
  for (const name of PAIRS) {
    it(`data/${name}.greffon.js has the exports of data/${name}.js`, async () => {
      const demo = await import(`../src/data/${name}.js`)
      const plugin = await import(`../src/data/${name}.greffon.js`)
      expect(kinds(plugin)).toEqual(kinds(demo))
    })
  }

  it('leaves the plugin build without fields, examples or vocabulary of the demo', async () => {
    const plugin = await import('../src/data/demo.greffon.js')
    const examples = await import('../src/data/examples.greffon.js')
    expect(plugin.DEMO_GROUPS).toEqual([])
    expect(plugin.demoField('ct_id')).toBeNull()
    expect(plugin.DEMO_DEFAULT_KEYS).toEqual({})
    expect(plugin.demoConfigFields()).toEqual([])
    expect(examples.demoLibrarySeed()).toEqual([])
  })
})
