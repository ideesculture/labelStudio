// Scripts of the plugin pages served by LsAssets (providencePlugin/labelStudio/host): launcher.js, inserted in the
// Providence pages, and install.js (installation screen, fallback page). Their settings come from a JSON data
// element: same guards as lib/hostBoot.js (single element, JSON data script, addresses of this site only), so that
// the CSRF token never leaves for another origin, neither in a form field nor in a header.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const HOST = path.resolve(__dirname, '../providencePlugin/labelStudio/host')
const run = (name) => new Function(fs.readFileSync(path.join(HOST, name), 'utf8'))()

const conf = (id, data, { type = 'application/json', tag = 'script' } = {}) => {
  const el = document.createElement(tag)
  el.id = id
  if (tag === 'script') el.setAttribute('type', type)
  el.textContent = typeof data === 'string' ? data : JSON.stringify(data)
  document.body.appendChild(el)
  return el
}

// XMLHttpRequest standing in for the network: requests recorded, answers given by the test
class FakeXHR {
  static sent = []
  open(method, url) {
    Object.assign(this, { method, url, headers: {}, responseHeaders: {} })
  }
  setRequestHeader(name, value) {
    this.headers[name] = value
  }
  getResponseHeader(name) {
    return this.responseHeaders[name] ?? null
  }
  send(body) {
    this.body = body
    FakeXHR.sent.push(this)
  }
  respond(status, json, headers = {}) {
    Object.assign(this, { status, responseText: JSON.stringify(json), responseHeaders: headers })
    this.onload()
  }
}

let savedXHR
beforeEach(() => {
  savedXHR = window.XMLHttpRequest
  window.XMLHttpRequest = FakeXHR
  FakeXHR.sent = []
  document.body.innerHTML = ''
})
afterEach(() => {
  window.XMLHttpRequest = savedXHR
  document.body.innerHTML = ''
})

const LAUNCHER = {
  hostUrl: '/index.php/labelStudio/LsHost/Index',
  openUrl: '/index.php/labelStudio/LsHost/Open',
  openMode: 'tab',
  texts: { loading: '…', close: 'Fermer' },
  statusUrl: '/index.php/labelStudio/LsApi/Status',
}

describe('launcher.js (Providence pages)', () => {
  afterEach(() => {
    delete window.LabelStudioLauncher
  })

  it.each([
    ['openUrl of another site', { openUrl: 'https://evil.example/Open' }],
    ['protocol-relative openUrl', { openUrl: '//evil.example/Open' }],
    ['openUrl with a tab that the URL parser removes', { openUrl: '/\t/evil.example/Open' }],
    ['openUrl with a backslash', { openUrl: '/\\evil.example/Open' }],
    ['javascript: hostUrl', { hostUrl: 'javascript:alert(1)' }],
    ['statusUrl of another site', { statusUrl: 'https://evil.example/Status' }],
    ['statusUrl missing', { statusUrl: undefined }],
  ])('does nothing with an address that is not of this site: %s', (_, change) => {
    conf('labelstudio-launcher-conf', { ...LAUNCHER, ...change })
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeUndefined()
  })

  it('does nothing without a single JSON data element', () => {
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeUndefined()
    conf('labelstudio-launcher-conf', LAUNCHER)
    conf('labelstudio-launcher-conf', LAUNCHER)
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeUndefined()
    document.body.innerHTML = ''
    conf('labelstudio-launcher-conf', LAUNCHER, { tag: 'div' })
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeUndefined()
    document.body.innerHTML = ''
    conf('labelstudio-launcher-conf', LAUNCHER, { type: 'text/javascript' })
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeUndefined()
    document.body.innerHTML = ''
    conf('labelstudio-launcher-conf', '{ not json')
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeUndefined()
  })

  it('posts the checked records to Open with the token, then reads a new token from Status', () => {
    document.body.innerHTML = '<form id="caFindResultsForm"><input type="checkbox" class="addItemToSetControl" value="12" checked></form>'
      + '<div class="labelstudio-results"><div class="labelstudio-checked" hidden><a href="#" class="labelstudio-launch-ids" data-table="ca_objects" data-csrf="tok1" data-label="{count}"></a></div></div>'
    conf('labelstudio-launcher-conf', LAUNCHER)
    const submitted = []
    const submit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(function () {
      const fields = {}
      for (const i of this.querySelectorAll('input')) fields[i.name] = i.value
      submitted.push({ action: this.getAttribute('action'), fields })
    })
    run('launcher.js')
    expect(window.LabelStudioLauncher).toBeDefined()
    expect(document.querySelector('.labelstudio-checked').hidden).toBe(false)
    const link = document.querySelector('.labelstudio-launch-ids')
    link.click()
    expect(submitted).toEqual([expect.objectContaining({ action: LAUNCHER.openUrl, fields: expect.objectContaining({ csrfToken: 'tok1', ids: '12' }) })])
    expect(FakeXHR.sent.map((x) => [x.method, x.url])).toEqual([['GET', LAUNCHER.statusUrl]])
    FakeXHR.sent[0].respond(200, { ok: true, data: { csrfToken: 'tok2' } })
    expect(link.getAttribute('data-csrf')).toBe('tok2')
    submit.mockRestore()
  })
})

const API = '/index.php/labelStudio/LsApi'
const installPage = (data, extra = '') => {
  document.body.innerHTML = '<button type="button" id="labelstudio-recheck">Revérifier</button><pre id="labelstudio-result" hidden></pre>' + extra
  conf('labelstudio-install-conf', data)
  run('install.js')
}

describe('install.js (installation screen, fallback page)', () => {
  it('shows every failure and sends the next request with the token of the answer', () => {
    installPage({ apiBase: API, csrfToken: 'tok1', target: 1 })
    document.getElementById('labelstudio-recheck').click()
    expect(FakeXHR.sent).toHaveLength(1)
    expect(FakeXHR.sent[0]).toMatchObject({ method: 'POST', url: API + '/EngineCheck', headers: { 'X-CSRF-Token': 'tok1' } })
    FakeXHR.sent[0].respond(500, { ok: false, error: { code: 'INTERNAL_ERROR', message: 'Moteur introuvable' } }, { 'X-CSRF-Token': 'tok2' })
    const result = document.getElementById('labelstudio-result')
    expect(result.hidden).toBe(false)
    expect(result.textContent).toBe('Moteur introuvable')
    document.getElementById('labelstudio-recheck').click()
    expect(FakeXHR.sent[1].headers['X-CSRF-Token']).toBe('tok2')
  })

  it('declares every POST as JSON, the only type the API accepts (security plan 2.5)', () => {
    installPage({ apiBase: API, csrfToken: 'tok1', target: 1 })
    document.getElementById('labelstudio-recheck').click()
    installPage({ apiBase: API, csrfToken: 'tok1', target: 1 }, '<button type="button" id="labelstudio-migrate">Installer</button>')
    document.getElementById('labelstudio-migrate').click()
    const posts = FakeXHR.sent.filter((x) => x.method === 'POST')
    expect(posts.map((x) => x.url)).toEqual([API + '/EngineCheck', API + '/Migrate'])
    for (const x of posts) expect(x.headers['Content-Type']).toBe('application/json')
  })

  it('never sends a path of wkhtmltopdf: EngineCheck only (security plan 1.2)', () => {
    installPage({ apiBase: API, csrfToken: 'tok1', target: 1 }, '<input type="text" id="labelstudio-path" value="/tmp/evil/wkhtmltopdf">')
    document.getElementById('labelstudio-recheck').click()
    expect(FakeXHR.sent.map((x) => [x.method, x.url])).toEqual([['POST', API + '/EngineCheck']])
    expect(String(FakeXHR.sent[0].body || '')).not.toContain('wkhtmltopdf')
  })

  it('replaces a refused token once by the one of Status', () => {
    installPage({ apiBase: API, csrfToken: 'old', target: 1 })
    document.getElementById('labelstudio-recheck').click()
    FakeXHR.sent[0].respond(403, { ok: false, error: { code: 'CSRF_INVALID', message: 'Jeton' } })
    expect(FakeXHR.sent[1]).toMatchObject({ method: 'GET', url: API + '/Status' })
    expect(FakeXHR.sent[1].headers['X-CSRF-Token']).toBeUndefined()
    FakeXHR.sent[1].respond(200, { ok: true, data: { csrfToken: 'fresh' } })
    expect(FakeXHR.sent[2]).toMatchObject({ method: 'POST', url: API + '/EngineCheck', headers: { 'X-CSRF-Token': 'fresh' } })
    FakeXHR.sent[2].respond(403, { ok: false, error: { code: 'CSRF_INVALID', message: 'Jeton refusé' } })
    expect(FakeXHR.sent).toHaveLength(3)
    expect(document.getElementById('labelstudio-result').textContent).toBe('Jeton refusé')
  })

  it.each([
    ['API of another site', { apiBase: 'https://evil.example/api' }],
    ['protocol-relative API', { apiBase: '//evil.example/api' }],
    ['API with a backslash', { apiBase: '/\\evil.example/api' }],
    ['API missing', { apiBase: undefined }],
  ])('sends nothing when the address is not of this site: %s', (_, change) => {
    installPage({ apiBase: API, csrfToken: 'tok1', target: 1, ...change })
    document.getElementById('labelstudio-recheck').click()
    expect(FakeXHR.sent).toHaveLength(0)
  })

  it('sends nothing without a single JSON data element', () => {
    installPage({ apiBase: API, csrfToken: 'tok1' }, '<script type="application/json" id="labelstudio-install-conf">{}</script>')
    document.getElementById('labelstudio-recheck').click()
    expect(FakeXHR.sent).toHaveLength(0)
  })
})
