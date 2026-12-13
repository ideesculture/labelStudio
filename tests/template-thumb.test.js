// TemplateThumb in plugin mode: a late answer for the previous template is not shown on the thumbnail.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, ref, nextTick } from 'vue'

// The rendering is replaced by the record it receives
vi.mock('../src/components/LabelRender.vue', async () => {
  const { h: hh } = await import('vue')
  return { default: { props: ['record', 'label', 'elements', 'images', 'fields'], render() { return hh('i', { class: 'rec' }, this.record?._title || '') } } }
})

let requests // Records requests waiting for their answer: { key, resolve }
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 0))
const tpl = (n) => ({ id: null, label: { width: 70, height: 37 }, elements: [], fields: { ['t_f' + n]: { label: 'F' + n, kind: 'template', template: '^x' } } })
const answer = (title) => json({ ok: true, data: { records: [{ id: 1, type: 'obj', title, values: {} }] } })

beforeEach(async () => {
  window.LABELSTUDIO_BOOT = { apiBase: '/api', csrfToken: 'x', context: {} }
  vi.resetModules()
  requests = []
  vi.stubGlobal('fetch', vi.fn((url, init) => new Promise((resolve) => requests.push({ key: JSON.parse(init.body).fields[0].key, resolve }))))
  const { selection } = await import('../src/lib/selection.js')
  Object.assign(selection, { ids: [1, 2], table: 'ca_objects' })
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

describe('TemplateThumb', () => {
  it('shows the record of the current template, not a late answer for the previous one', async () => {
    const TemplateThumb = (await import('../src/components/TemplateThumb.vue')).default
    const template = ref(tpl(1))
    document.body.innerHTML = '<div id="app"></div>'
    const app = createApp({ render: () => h(TemplateThumb, { template: template.value }) })
    app.mount('#app')
    template.value = tpl(2)
    await nextTick()
    // POST requests leave one at a time (lib/api.js): the second one waits for the answer to the first
    expect(requests.map((r) => r.key)).toEqual(['t_f1'])
    requests[0].resolve(answer('First'))
    await flush()
    await nextTick()
    expect(requests.map((r) => r.key)).toEqual(['t_f1', 't_f2'])
    expect(document.querySelector('.rec').textContent).not.toBe('First')
    requests[1].resolve(answer('Second'))
    await flush()
    await nextTick()
    expect(document.querySelector('.rec').textContent).toBe('Second')
    app.unmount()
  })
})
