// LabelRender: identical labels share a cached rendering, but not in "fields" mode when their field labels differ.
import { describe, it, expect, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, h } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

const LabelRender = (await import('../src/components/LabelRender.vue')).default
const { textEl } = await import('../src/lib/template.js')

let app
afterEach(() => app?.unmount())

describe('LabelRender', () => {
  it('renders the field labels of each template in "fields" mode', () => {
    const label = { width: 70, height: 37 }
    const elements = [textEl('t_name', 2, 2, 60, 8, { fit: 'nowrap' })]
    const box = (labelText) => h(LabelRender, { label, elements, mode: 'fields', fields: { t_name: { label: labelText, kind: 'template', template: '^x' } } })
    document.body.innerHTML = '<div id="app"></div>'
    app = createApp({ render: () => [h('div', { class: 'a' }, [box('Alpha')]), h('div', { class: 'b' }, [box('Beta')])] })
    app.mount('#app')
    expect(document.querySelector('.a').textContent).toContain('Alpha')
    expect(document.querySelector('.b').textContent).toContain('Beta')
  })
})
