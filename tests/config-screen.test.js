// Configuration screen in plugin mode: reading of the fields when the table or the type changes (one request,
// the latest answer wins, confirmation before discarding unsaved changes). The API is a stubbed fetch; the
// answers to the Fields requests of the screen are given by each test.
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
const TABLES = [
  { table: 'ca_objects', name: 'Objects', types: [{ code: 'box', name: 'Box' }] },
  { table: 'ca_entities', name: 'Entities', types: [{ code: 'ind', name: 'Person' }] },
]

let requests // Fields requests of the configuration screen, waiting for their answer
let posts // POST requests: { action, body }
let app
const json = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })
const fields = (...keys) => json({ ok: true, data: { fields: keys.map((key, rank) => ({ key, label: key, rank, enabled: true, kind: 'bundle', bundle: key, source: 'default' })) } })
const flush = () => new Promise((r) => setTimeout(r, 0))
const keys = () => [...document.querySelectorAll('.row .key')].map((el) => el.textContent)
const selects = () => document.querySelectorAll('.filters select')

async function choose(select, value) {
  select.value = value
  select.dispatchEvent(new Event('change'))
  await flush()
}

beforeEach(async () => {
  localStorage.clear()
  window.LABELSTUDIO_BOOT = structuredClone(BOOT)
  location.hash = '#/configuration'
  vi.resetModules()
  requests = []
  posts = []
  vi.stubGlobal(
    'fetch',
    vi.fn((url, init) => {
      const u = new URL(String(url), 'http://localhost')
      const action = u.pathname.split('/').pop()
      const query = Object.fromEntries(u.searchParams)
      if (init?.method === 'POST') {
        const body = JSON.parse(init.body)
        posts.push({ action, body })
        if (action === 'FieldsSave') return Promise.resolve(fields(...body.fields.map((f) => f.key)))
        return Promise.resolve(json({ ok: true, data: {} }))
      }
      if (action === 'Tables') return Promise.resolve(json({ ok: true, data: TABLES }))
      if (action === 'Settings') return Promise.resolve(json({ ok: true, data: { singlePageEngine: 'server', openMode: 'iframe' } }))
      if (action === 'Fields' && query.mode === 'config') return new Promise((resolve) => requests.push({ query, resolve }))
      return Promise.resolve(json({ ok: true, data: { fields: [], records: [] } }))
    }),
  )
  const ConfigScreen = (await import('../src/components/ConfigScreen.vue')).default
  document.body.innerHTML = '<div id="app"></div>'
  app = createApp(ConfigScreen)
  app.mount('#app')
  await flush()
  // first reading: all the types of the first table
  expect(requests).toHaveLength(1)
  requests[0].resolve(fields('ca_objects.idno', 'ca_objects.preferred_labels'))
  await flush()
  await flush()
})

afterEach(() => {
  app.unmount()
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

describe('ConfigScreen fields', () => {
  it('shows the fields of the table', () => {
    expect(keys()).toEqual(['ca_objects.idno', 'ca_objects.preferred_labels'])
  })

  it('reads the fields once, for all types, when the table changes with a type chosen', async () => {
    await choose(selects()[1], 'box')
    expect(requests).toHaveLength(2)
    expect(requests[1].query).toMatchObject({ table: 'ca_objects', type: 'box' })
    requests[1].resolve(fields('ca_objects.idno'))
    await flush()
    await choose(selects()[0], 'ca_entities')
    await flush()
    expect(requests).toHaveLength(3)
    expect(requests[2].query.table).toBe('ca_entities')
    expect(requests[2].query.type).toBeUndefined()
  })

  it('shows the answer of the latest request, whatever the order of the answers', async () => {
    await choose(selects()[1], 'box')
    await choose(selects()[1], '')
    expect(requests).toHaveLength(3)
    requests[2].resolve(fields('all.types'))
    await flush()
    requests[1].resolve(fields('box.only'))
    await flush()
    await flush()
    expect(keys()).toEqual(['all.types'])
  })

  it('asks before discarding unsaved changes, and stays on the table when refused', async () => {
    const input = document.querySelector('.row .lbl')
    input.value = 'Number'
    input.dispatchEvent(new Event('input'))
    await flush()
    const confirm = vi.fn(() => false)
    vi.stubGlobal('confirm', confirm)
    await choose(selects()[0], 'ca_entities')
    await flush()
    expect(confirm).toHaveBeenCalledTimes(1)
    expect(requests).toHaveLength(1)
    expect(selects()[0].value).toBe('ca_objects')
    expect(document.querySelector('.row .lbl').value).toBe('Number')
    confirm.mockReturnValue(true)
    await choose(selects()[0], 'ca_entities')
    expect(requests).toHaveLength(2)
    expect(requests[1].query.table).toBe('ca_entities')
  })

  it('does not ask a second time once the changes are discarded, while the fields load', async () => {
    const input = document.querySelector('.row .lbl')
    input.value = 'Number'
    input.dispatchEvent(new Event('input'))
    const confirm = vi.fn(() => true)
    vi.stubGlobal('confirm', confirm)
    await choose(selects()[0], 'ca_entities')
    await choose(selects()[1], 'ind')
    expect(confirm).toHaveBeenCalledTimes(1)
    expect(requests).toHaveLength(3)
  })
})

describe('ConfigScreen saving', () => {
  const saveButton = () => document.querySelector('.actions .btn')
  const setRadio = async (value) => {
    const radio = document.querySelector(`input[type="radio"][value="${value}"]`)
    radio.checked = true
    radio.dispatchEvent(new Event('change'))
    await flush()
  }
  async function save() {
    saveButton().click()
    await flush()
    await flush()
  }

  it('saves the settings alone without sending the fields', async () => {
    await flush()
    await setRadio('tab')
    expect(saveButton().disabled).toBe(false)
    await save()
    expect(posts.map((p) => p.action)).toEqual(['SettingsSave'])
    expect(posts[0].body.openMode).toBe('tab')
  })

  it('saves the fields read and changed', async () => {
    const input = document.querySelector('.row .lbl')
    input.value = 'Number'
    input.dispatchEvent(new Event('input'))
    await flush()
    await save()
    expect(posts.map((p) => p.action)).toEqual(['FieldsSave'])
    expect(posts[0].body.fields.map((f) => f.label)).toEqual(['Number', 'ca_objects.preferred_labels'])
  })

  it('cannot save while the fields load; after a failed reading, saves the settings alone', async () => {
    await setRadio('tab')
    await choose(selects()[0], 'ca_entities')
    expect(saveButton().disabled).toBe(true)
    await save()
    expect(posts).toEqual([])
    requests[1].resolve(json({ ok: false, error: { code: 'INTERNAL', message: 'Boom' } }))
    await flush()
    await flush()
    expect(keys()).toEqual([])
    expect(saveButton().disabled).toBe(false)
    await save()
    expect(posts.map((p) => p.action)).toEqual(['SettingsSave'])
  })

  it('reads the fields again with “Retry” after a failed reading', async () => {
    await choose(selects()[0], 'ca_entities')
    requests[1].resolve(json({ ok: false, error: { code: 'INTERNAL', message: 'Boom' } }))
    await flush()
    await flush()
    const retry = document.querySelector('.fields-error button')
    expect(retry).not.toBeNull()
    retry.click()
    await flush()
    expect(requests).toHaveLength(3)
    expect(requests[2].query.table).toBe('ca_entities')
    requests[2].resolve(fields('ca_entities.idno'))
    await flush()
    await flush()
    expect(keys()).toEqual(['ca_entities.idno'])
    expect(document.querySelector('.fields-error')).toBeNull()
  })
})
