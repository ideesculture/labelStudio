// First record of the selection for the thumbnails (lib/selection.js readSample, TemplateThumb), in plugin mode:
// one request per template, answers kept within a limit, no request made by a rendering.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, h, ref, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

let mod
let requests
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 0))
// Template with its own field (no library entry): the request key is its list of fields
const tpl = (n) => ({ id: null, label: { width: 70, height: 37 }, elements: [], fields: { ['t_f' + n]: { label: 'F' + n, kind: 'template', template: '^x' } } })

beforeEach(async () => {
  window.LABELSTUDIO_BOOT = { apiBase: '/api', csrfToken: 'x', context: {} }
  vi.resetModules()
  requests = []
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    const body = JSON.parse(init.body)
    requests.push(body)
    return json({ ok: true, data: { records: [{ id: 1, type: 'obj', title: 'R1', values: { [body.fields[0].key]: 'V' } }] } })
  }))
  mod = await import('../src/lib/selection.js')
  Object.assign(mod.selection, { ids: [1, 2, 3], table: 'ca_objects' })
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

describe('lib/selection readSample', () => {
  it('reads nothing without a selection or without fields', () => {
    expect(mod.sampleKey({ id: null, fields: {} })).toBeNull()
    mod.selection.ids = []
    expect(mod.sampleKey(tpl(1))).toBeNull()
    expect(mod.readSample(tpl(1)).record).toBeNull()
    expect(requests).toHaveLength(0)
  })

  it('sends one request per template and keeps the answer', async () => {
    const a = mod.readSample(tpl(1))
    const b = mod.readSample(tpl(1))
    expect(requests).toHaveLength(1)
    expect(requests[0].ids).toEqual([1])
    expect((await a.promise)._title).toBe('R1')
    expect(await b.promise).toBe(await a.promise)
    expect(mod.readSample(tpl(1)).record._title).toBe('R1')
    expect(requests).toHaveLength(1)
  })

  // POST requests leave one at a time (lib/api.js): they are counted once all have left
  it('keeps the answers of the last 50 templates', async () => {
    await mod.readSample(tpl(0)).promise
    for (let n = 1; n <= 49; n++) mod.readSample(tpl(n))
    mod.readSample(tpl(0)) // used again: now the most recent
    mod.readSample(tpl(50))
    await flush()
    expect(requests).toHaveLength(51)
    mod.readSample(tpl(0))
    await flush()
    expect(requests).toHaveLength(51)
    mod.readSample(tpl(1)) // the oldest, dropped
    await flush()
    expect(requests).toHaveLength(52)
  })
})

describe('TemplateThumb', () => {
  it('reads the sample once, not at every rendering, and shows it', async () => {
    const TemplateThumb = (await import('../src/components/TemplateThumb.vue')).default
    const template = tpl(1)
    const width = ref(220)
    document.body.innerHTML = '<div id="app"></div>'
    const app = createApp({ render: () => [h(TemplateThumb, { template, maxW: width.value }), h(TemplateThumb, { template })] })
    app.mount('#app')
    await flush()
    await flush()
    expect(requests).toHaveLength(1)
    width.value = 300
    await nextTick()
    await flush()
    expect(requests).toHaveLength(1)
    app.unmount()
  })
})
