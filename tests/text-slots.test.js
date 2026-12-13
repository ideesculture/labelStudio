// components/TextSlots.vue: translated sentences with markup placed by the template (no v-html).
import { describe, it, expect, afterEach } from 'vitest'
import { createApp, h } from 'vue'
import TextSlots from '../src/components/TextSlots.vue'

let app
afterEach(() => {
  app?.unmount()
  app = null
})

function render(text, slots) {
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp({ render: () => h('p', null, h(TextSlots, { text }, slots)) })
  app.mount('#app')
  return document.querySelector('p')
}

describe('TextSlots', () => {
  it('puts each slot in place of its {name}', () => {
    const p = render('Printing starts at cell {cell} ({n} left).', { cell: () => h('strong', null, '3'), n: () => '2' })
    expect(p.innerHTML).toBe('Printing starts at cell <strong>3</strong> (2 left).')
  })

  it('shows the text as text, never as markup', () => {
    const p = render('<img src=x onerror=alert(1)> {key}', { key: () => h('span', { class: 'kbd' }, 'Ctrl A') })
    expect(p.querySelector('img')).toBeNull()
    expect(p.textContent).toBe('<img src=x onerror=alert(1)> Ctrl A')
  })

  it('leaves a {name} without a slot as written', () => {
    expect(render('{a} and {b}', { a: () => 'A' }).textContent).toBe('A and {b}')
  })
})
