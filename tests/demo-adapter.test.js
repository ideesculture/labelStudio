// Same exports in the demo modules and their plugin build counterparts, which hold no demo data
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

  it('shows an engine in service on the installation screen of the demo', async () => {
    const { createApp } = await import('vue')
    const { default: InstallScreen } = await import('../src/components/InstallScreen.vue')
    const el = document.createElement('div')
    const app = createApp(InstallScreen)
    app.mount(el)
    expect(el.querySelector('.kv dd').className).toBe('ok')
    app.unmount()
  })

  it('gives the installation help of the engine chosen on the server', async () => {
    const { createApp } = await import('vue')
    const { DEMO_STATUS } = await import('../src/data/demo.js')
    const { default: InstallScreen } = await import('../src/components/InstallScreen.vue')
    const engine = { ...DEMO_STATUS.engine }
    const help = () => {
      const el = document.createElement('div')
      const app = createApp(InstallScreen)
      app.mount(el)
      const text = el.querySelector('.msg code').textContent
      app.unmount()
      return text
    }
    try {
      Object.assign(DEMO_STATUS.engine, { state: 'missing' })
      expect(help()).toContain('wkhtmltox')
      Object.assign(DEMO_STATUS.engine, { name: 'chromium' })
      expect(help()).toBe('apt install chromium')
    } finally {
      Object.assign(DEMO_STATUS.engine, engine)
    }
  })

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
