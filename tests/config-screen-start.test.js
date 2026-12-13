// Configuration screen in plugin mode: a failed reading at the opening (tables or settings) is shown with
// “Retry”, which reads again what is missing.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp } from 'vue'

const BOOT = {
  apiBase: '/api',
  csrfToken: 'x',
  user: { id: 5, groups: [] },
  rights: { print: true, editTemplates: true, manageShared: true, configure: true },
  schema: { state: 'ok' },
  engine: { state: 'ok' },
  context: {},
}
const TABLES = [{ table: 'ca_objects', name: 'Objects', types: [] }]

let calls
let failing // actions answered with an error, once each
let app
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const flush = () => new Promise((r) => setTimeout(r, 0))
const count = (action) => calls.filter((c) => c.action === action).length

async function mount() {
  const ConfigScreen = (await import('../src/components/ConfigScreen.vue')).default
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(ConfigScreen)
  app.mount('#app')
  await flush()
  await flush()
}

beforeEach(() => {
  localStorage.clear()
  window.LABELSTUDIO_BOOT = structuredClone(BOOT)
  location.hash = '#/configuration'
  vi.resetModules()
  calls = []
  failing = new Set()
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url, init) => {
      const u = new URL(String(url), 'http://localhost')
      const action = u.pathname.split('/').pop()
      const query = Object.fromEntries(u.searchParams)
      calls.push({ action, query, body: init?.body ? JSON.parse(init.body) : null })
      if (failing.delete(action)) return json({ ok: false, error: { code: 'INTERNAL', message: 'Boom' } })
      if (action === 'Tables') return json({ ok: true, data: TABLES })
      if (action === 'Settings') return json({ ok: true, data: { singlePageEngine: 'server', openMode: 'tab' } })
      if (action === 'Fields' && query.mode === 'config') return json({ ok: true, data: { fields: [{ key: 'ca_objects.idno', label: 'Number', rank: 0, enabled: true, kind: 'bundle', bundle: 'ca_objects.idno' }] } })
      return json({ ok: true, data: { fields: [], records: [] } })
    }),
  )
})

afterEach(() => {
  app.unmount()
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

const configFields = () => calls.filter((c) => c.action === 'Fields' && c.query.mode === 'config').length

describe('ConfigScreen opening', () => {
  it('shows a failed reading of the tables with “Retry”, which reads tables, fields and settings', async () => {
    failing.add('Tables')
    await mount()
    const retry = document.querySelector('.start-error button')
    expect(retry).not.toBeNull()
    expect(count('Settings')).toBe(0)
    retry.click()
    await flush()
    await flush()
    expect(count('Tables')).toBe(2)
    expect(configFields()).toBe(1)
    expect(count('Settings')).toBe(1)
    expect(document.querySelector('.start-error')).toBeNull()
    expect(document.querySelector('input[type="radio"][value="tab"]').checked).toBe(true)
  })

  it('reads only the settings again when they alone failed, without reading the fields over', async () => {
    failing.add('Settings')
    await mount()
    const label = document.querySelector('.row .lbl')
    label.value = 'Edited'
    label.dispatchEvent(new Event('input'))
    document.querySelector('.start-error button').click()
    await flush()
    await flush()
    expect(count('Tables')).toBe(1)
    expect(configFields()).toBe(1)
    expect(count('Settings')).toBe(2)
    expect(document.querySelector('.row .lbl').value).toBe('Edited')
  })

  it('never offers to save fields that could not be read, even after a change of the groups', async () => {
    failing.add('Fields')
    await mount()
    expect(document.querySelector('.fields-error')).not.toBeNull()
    document.querySelector('.addg button').click()
    await flush()
    const name = document.querySelector('.gname')
    name.value = 'Renamed'
    name.dispatchEvent(new Event('change'))
    await flush()
    expect(document.querySelector('.gname').value).toBe('Renamed')
    expect(document.querySelector('.actions .btn.primary').disabled).toBe(true)
    // the settings, read, can still be saved alone
    document.querySelector('input[type="radio"][value="iframe"]').click()
    await flush()
    expect(document.querySelector('.actions .btn.primary').disabled).toBe(false)
    document.querySelector('.actions .btn.primary').click()
    await flush()
    expect(count('FieldsSave')).toBe(0)
    expect(count('SettingsSave')).toBe(1)
  })
})
