// Numeric field (NumField.vue): number shown in the interface language, comma or point accepted when typing in
// every language, value emitted always a number; accessible name.
import { describe, it, expect, vi, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

let app
// Mounts the field in a language forced by ?lang= (stand-alone demo: no plugin mode)
async function mountIn(lang, props = {}) {
  history.replaceState(null, '', location.pathname + '?lang=' + lang)
  vi.resetModules()
  const { createApp, h, ref } = await import('vue')
  const NumField = (await import('../src/components/NumField.vue')).default
  const value = ref(props.modelValue ?? 1.5)
  const emitted = []
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp({
    render: () => h(NumField, { ...props, modelValue: value.value, 'onUpdate:modelValue': (v) => { emitted.push(v); value.value = v } }),
  })
  app.mount('#app')
  return { input: document.querySelector('input'), emitted }
}
const type = (input, text) => {
  input.dispatchEvent(new Event('focus'))
  input.value = text
  input.dispatchEvent(new Event('input'))
}

afterEach(() => {
  app?.unmount()
  history.replaceState(null, '', location.pathname)
  vi.resetModules()
})

describe('NumField', () => {
  it('shows a decimal comma in French and accepts a comma or a point', async () => {
    const { input, emitted } = await mountIn('fr')
    expect(input.value).toBe('1,5')
    type(input, '2.5')
    type(input, '2,75')
    expect(emitted).toEqual([2.5, 2.75])
    input.dispatchEvent(new Event('blur'))
    await Promise.resolve()
    expect(input.value).toBe('2,75')
  })

  it('shows a decimal point in English and accepts a comma or a point', async () => {
    const { input, emitted } = await mountIn('en')
    expect(input.value).toBe('1.5')
    type(input, '2,5')
    type(input, '3.25')
    expect(emitted).toEqual([2.5, 3.25])
    input.dispatchEvent(new Event('blur'))
    await Promise.resolve()
    expect(input.value).toBe('3.25')
  })

  it('emits numbers with the arrows, shown in the language', async () => {
    const { input, emitted } = await mountIn('fr', { modelValue: 1, step: 0.5 })
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }))
    expect(emitted).toEqual([1.5])
    expect(typeof emitted[0]).toBe('number')
    await new Promise((r) => setTimeout(r, 0))
    expect(input.value).toBe('1,5')
  })

  it('is named by its title, or by an outside label', async () => {
    let { input } = await mountIn('en', { label: 'W', title: 'Width' })
    expect(input.getAttribute('aria-label')).toBe('Width')
    app.unmount()
    ;({ input } = await mountIn('en', { inputId: 'radius' }))
    expect(input.id).toBe('radius')
    expect(input.hasAttribute('aria-label')).toBe(false)
  })
})
