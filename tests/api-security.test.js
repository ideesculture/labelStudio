// lib/api.js in plugin mode: CSRF token renewed from the answers, one new attempt after CSRF_INVALID, POST requests
// one at a time, session expiry told apart from an ordinary failure, delay and cancellation of a call.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const json = (body, headers = {}, status = 200) => ({ status, headers: new Headers({ 'Content-Type': 'application/json', ...headers }), json: async () => body })
const html = (status, extra = {}) => ({ status, headers: new Headers({ 'Content-Type': 'text/html' }), json: async () => { throw new SyntaxError('html') }, ...extra })
const flush = () => new Promise((r) => setTimeout(r, 0))
const actionOf = (url) => new URL(String(url), 'http://localhost').pathname.split('/').pop()

let mod
let sent // { action, method, token }
let parent

beforeEach(async () => {
  window.LABELSTUDIO_BOOT = { apiBase: '/api', csrfToken: 'boot-token', context: {} }
  parent = { postMessage: vi.fn() }
  vi.spyOn(window, 'parent', 'get').mockReturnValue(parent)
  vi.resetModules()
  sent = []
  mod = await import('../src/lib/api.js')
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

// Server answering with the given function; every request is recorded first
function server(answer) {
  const fetch = vi.fn(async (url, init) => {
    const call = { action: actionOf(url), method: init.method, token: init.headers['X-CSRF-Token'] }
    sent.push(call)
    return answer(call, init)
  })
  vi.stubGlobal('fetch', fetch)
  return fetch
}

// Server of a recent Providence: a token is valid once; Status gives a new one; POST answers give none
function singleUseServer() {
  const valid = new Set(['boot-token'])
  let n = 0
  return server(({ action, method, token }) => {
    if (action === 'Status') {
      const fresh = 'status-' + ++n
      valid.add(fresh)
      return json({ ok: true, data: { csrfToken: fresh } })
    }
    if (method === 'POST') {
      if (!valid.has(token)) return json({ ok: false, error: { code: 'CSRF_INVALID', message: 'Invalid token.' } }, {}, 403)
      valid.delete(token)
    }
    return json({ ok: true, data: { action } })
  })
}

const sequence = () => sent.map((c) => c.method + ' ' + c.action + (c.token ? ' ' + c.token : ''))

describe('CSRF token', () => {
  it('is not part of the start-up state', () => {
    expect(mod.boot.csrfToken).toBeUndefined()
    expect(window.LABELSTUDIO_BOOT.csrfToken).toBe('boot-token')
  })

  it('sends the token of the host page, then the one each answer gives (header or meta)', async () => {
    let n = 0
    server(({ action }) => {
      n++
      if (n === 1) return json({ ok: true, data: {} }, { 'X-CSRF-Token': 'from-header' })
      if (n === 2) return json({ ok: true, data: {}, meta: { csrfToken: 'from-meta' } })
      return json({ ok: true, data: { action } })
    })
    await mod.api.post('Records', {})
    await mod.api.post('Records', {})
    await mod.api.post('Records', {})
    expect(sent.map((c) => c.token)).toEqual(['boot-token', 'from-header', 'from-meta'])
  })

  it('takes the token given by Status, and by applyStatus', async () => {
    server(({ action }) => (action === 'Status' ? json({ ok: true, data: { csrfToken: 'from-status' } }) : json({ ok: true, data: {} })))
    await mod.api.get('Status')
    await mod.api.post('Log', {})
    mod.applyStatus({ csrfToken: 'applied', schema: { state: 'ok' } })
    await mod.api.post('Log', {})
    expect(sent.filter((c) => c.method === 'POST').map((c) => c.token)).toEqual(['from-status', 'applied'])
    expect(mod.boot.csrfToken).toBeUndefined()
  })

  it('renews a refused token through Status and sends the request again, once', async () => {
    singleUseServer()
    await mod.api.post('Selection', {})
    const { data } = await mod.api.post('Records', {})
    expect(data.action).toBe('Records')
    expect(sequence()).toEqual(['POST Selection boot-token', 'POST Records boot-token', 'GET Status', 'POST Records status-1'])
  })

  it('renews a used token before the next POST once the server is known to accept a token once only', async () => {
    singleUseServer()
    await mod.api.post('Selection', {})
    await mod.api.post('Records', {}) // refused, renewed, sent again
    sent = []
    await mod.api.post('Jobs', {})
    await mod.api.post('Log', {})
    expect(sequence()).toEqual(['GET Status', 'POST Jobs status-2', 'GET Status', 'POST Log status-3'])
  })

  it('keeps the token with a server that accepts it again (no request to Status)', async () => {
    server(() => json({ ok: true, data: {} }))
    await mod.api.post('Selection', {})
    await mod.api.post('Records', {})
    await mod.api.post('Log', {})
    expect(sequence()).toEqual(['POST Selection boot-token', 'POST Records boot-token', 'POST Log boot-token'])
  })

  it('gives up after one new attempt', async () => {
    server(({ action }) => (action === 'Status' ? json({ ok: true, data: { csrfToken: 'new' } })
      : json({ ok: false, error: { code: 'CSRF_INVALID', message: 'Invalid token.' } }, {}, 403)))
    await expect(mod.api.post('TemplateSave', {})).rejects.toMatchObject({ code: 'CSRF_INVALID', status: 403 })
    expect(sequence()).toEqual(['POST TemplateSave boot-token', 'GET Status', 'POST TemplateSave new'])
  })

  it('fails when Status gives no new token', async () => {
    server(({ action }) => (action === 'Status' ? json({ ok: true, data: {} })
      : json({ ok: false, error: { code: 'CSRF_INVALID', message: 'Invalid token.' } }, {}, 403)))
    await expect(mod.api.post('TemplateSave', {})).rejects.toMatchObject({ code: 'CSRF_INVALID' })
    expect(sequence()).toEqual(['POST TemplateSave boot-token', 'GET Status'])
  })
})

describe('POST queue', () => {
  it('sends one POST at a time, with the token of the previous answer', async () => {
    const answers = []
    let n = 0
    server(() => new Promise((resolve) => answers.push(() => resolve(json({ ok: true, data: {} }, { 'X-CSRF-Token': 't' + ++n })))))
    const a = mod.api.post('Records', {})
    const b = mod.api.post('Records', {})
    const c = mod.api.post('Log', {})
    await flush()
    expect(sent).toHaveLength(1)
    answers[0]()
    await flush()
    expect(sent).toHaveLength(2)
    answers[1]()
    await flush()
    answers[2]()
    await Promise.all([a, b, c])
    expect(sent.map((x) => x.token)).toEqual(['boot-token', 't1', 't2'])
  })

  it('does not hold GET requests behind the POST requests', async () => {
    server(({ method }) => (method === 'POST' ? new Promise(() => {}) : json({ ok: true, data: 'read' })))
    mod.api.post('Records', {})
    expect((await mod.api.get('Templates')).data).toBe('read')
  })

  it('lets a waiting request leave at once when its signal aborts, without letting the next one pass', async () => {
    const answers = []
    server(() => new Promise((resolve) => answers.push(() => resolve(json({ ok: true, data: {} })))))
    const first = mod.api.post('Records', {})
    const ctrl = new AbortController()
    const second = mod.api.post('Records', {}, { signal: ctrl.signal })
    const third = mod.api.post('Log', {})
    ctrl.abort()
    await expect(second).rejects.toMatchObject({ code: 'ABORTED' })
    await flush()
    expect(sent.map((c) => c.action)).toEqual(['Records'])
    answers[0]()
    await first
    await flush()
    expect(sent.map((c) => c.action)).toEqual(['Records', 'Log'])
    answers[1]()
    await third
  })

  it('goes on after a failed request', async () => {
    let n = 0
    server(() => (++n === 1 ? Promise.reject(new TypeError('Failed to fetch')) : json({ ok: true, data: 'ok' })))
    const a = mod.api.post('Records', {})
    const b = mod.api.post('Log', {})
    await expect(a).rejects.toMatchObject({ code: 'NETWORK' })
    expect((await b).data).toBe('ok')
  })

  it('never sends again a request that may have reached the server (network failure, no answer in time)', async () => {
    server(() => Promise.reject(new TypeError('Failed to fetch')))
    await expect(mod.api.post('Jobs', {})).rejects.toMatchObject({ code: 'NETWORK' })
    expect(sent).toHaveLength(1)
  })
})

describe('body that cannot be sent', () => {
  it('fails at once, and leaves the queue free for the next POST', async () => {
    const answers = []
    server(() => new Promise((resolve) => answers.push(() => resolve(json({ ok: true, data: 'ok' })))))
    const first = mod.api.post('Records', {})
    const circular = {}
    circular.self = circular
    await expect(mod.api.post('TemplateSave', circular)).rejects.toMatchObject({ code: 'BAD_REQUEST' })
    await expect(mod.api.post('Log', { n: 10n })).rejects.toMatchObject({ code: 'BAD_REQUEST' })
    const next = mod.api.post('Jobs', {})
    answers[0]()
    await first
    await flush()
    answers[1]()
    expect((await next).data).toBe('ok')
    expect(sent.map((c) => c.action)).toEqual(['Records', 'Jobs'])
    // and with no POST in progress
    await expect(mod.api.post('TemplateSave', circular)).rejects.toMatchObject({ code: 'BAD_REQUEST' })
    const last = mod.api.post('Log', {})
    await flush()
    answers[2]()
    expect((await last).data).toBe('ok')
  })
})

describe('POST priorities', () => {
  it('sends a cancellation first, the actions of the user before the background readings, one at a time', async () => {
    const answers = []
    server(() => new Promise((resolve) => answers.push(() => resolve(json({ ok: true, data: {} })))))
    const all = [
      mod.api.post('Records', { n: 1 }, { priority: 'background' }), // leaves at once (queue empty)
      mod.api.post('Records', { n: 2 }, { priority: 'background' }),
      mod.api.post('Records', { n: 3 }, { priority: 'background' }),
      mod.api.post('TemplateSave', {}),
      mod.api.post('Log', {}, { priority: 'background' }),
      mod.api.post('Jobs', {}),
      mod.api.post('JobCancel', {}, { priority: 'cancel' }),
    ]
    for (let i = 0; i < all.length; i++) {
      await flush()
      expect(sent).toHaveLength(i + 1) // never two at once
      answers[i]()
    }
    await Promise.all(all)
    expect(sent.map((c) => c.action)).toEqual(['Records', 'JobCancel', 'TemplateSave', 'Jobs', 'Records', 'Records', 'Log'])
  })
})

describe('delay passed on a POST', () => {
  const hangingPost = () => server((call, init) => new Promise((resolve, reject) => {
    init.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))
  }))

  it('says that a change may have been carried out', async () => {
    vi.useFakeTimers()
    hangingPost()
    const save = mod.api.post('TemplateSave', {}).catch((e) => e)
    await vi.advanceTimersByTimeAsync(mod.TIMEOUTS.TemplateSave)
    const err = await save
    expect(err).toMatchObject({ code: 'NETWORK', details: { timeout: true, maybeDone: true } })
    expect(err.message).toMatch(/may have been carried out/)
    expect(sent).toHaveLength(1)
  })

  it('gives the saving and the print jobs more time than the default', () => {
    expect(mod.TIMEOUTS.TemplateSave).toBeGreaterThan(mod.TIMEOUTS.default)
    expect(mod.TIMEOUTS.Jobs).toBeGreaterThan(mod.TIMEOUTS.default)
  })

  it('says nothing of the kind for a reading', async () => {
    vi.useFakeTimers()
    hangingPost()
    const read = mod.api.post('Records', {}, { timeoutMs: 100 }).catch((e) => e)
    await vi.advanceTimersByTimeAsync(100)
    const err = await read
    expect(err.details).toEqual({ timeout: true })
  })
})

describe('session expiry', () => {
  const expiredMessages = () => parent.postMessage.mock.calls.filter(([m]) => m.type === 'session-expired').length

  it('is concluded from a redirection (login page), told to the host page once', async () => {
    server(() => ({ type: 'opaqueredirect', status: 0, headers: new Headers() }))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    await expect(mod.api.post('Log', {})).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    expect(expiredMessages()).toBe(1)
    expect(fetch.mock.calls[0][1].redirect).toBe('manual')
  })

  it('is concluded from a 401 or 403 without JSON', async () => {
    server(() => html(401))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    vi.resetModules()
    mod = await import('../src/lib/api.js')
    server(() => html(403))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    expect(expiredMessages()).toBe(2)
  })

  it('is not concluded from a 403 without JSON when the probe of Status gets an answer of the API', async () => {
    server(({ action }) => (action === 'Status' ? json({ ok: true, data: {} }) : html(403)))
    await expect(mod.api.post('Records', {})).rejects.toMatchObject({ code: 'BAD_RESPONSE', status: 403 })
    expect(sequence()).toEqual(['POST Records boot-token', 'GET Status'])
    expect(expiredMessages()).toBe(0)
  })

  it('is concluded from a 403 without JSON when the probe of Status is sent to the login page', async () => {
    server(({ action }) => (action === 'Status' ? { type: 'opaqueredirect', status: 0, headers: new Headers() } : html(403)))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    expect(sequence()).toEqual(['GET Templates', 'GET Status'])
    expect(expiredMessages()).toBe(1)
  })

  it('is not concluded from an error page of a proxy, nor from a cut answer', async () => {
    server(() => html(502))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'BAD_RESPONSE', status: 502 })
    server(() => html(500))
    await expect(mod.api.post('Records', {})).rejects.toMatchObject({ code: 'BAD_RESPONSE', status: 500 })
    server(() => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => { throw new SyntaxError('cut') } }))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'BAD_RESPONSE' })
    expect(expiredMessages()).toBe(0)
  })

  it('is told again after a new login (an answer of the API)', async () => {
    let state = 'expired'
    server(() => (state === 'expired' ? html(401) : json({ ok: true, data: {} })))
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    state = 'logged'
    await mod.api.get('Templates')
    state = 'expired'
    await expect(mod.api.get('Templates')).rejects.toMatchObject({ code: 'SESSION_EXPIRED' })
    expect(expiredMessages()).toBe(2)
  })
})

describe('delays', () => {
  // fetch that waits for ever, unless its signal aborts (as the browser's fetch does)
  const hanging = () => server((call, init) => new Promise((resolve, reject) => {
    init.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))
  }))

  it('abandons a call without an answer in time', async () => {
    vi.useFakeTimers()
    hanging()
    const p = mod.api.get('Templates')
    const caught = p.catch((e) => e)
    await vi.advanceTimersByTimeAsync(mod.TIMEOUTS.default)
    const err = await caught
    expect(err).toMatchObject({ code: 'NETWORK', details: { timeout: true } })
  })

  it('gives the long actions more time, and a call its own delay', async () => {
    vi.useFakeTimers()
    hanging()
    let done = false
    mod.api.post('Migrate', {}).catch(() => { done = true })
    await vi.advanceTimersByTimeAsync(mod.TIMEOUTS.default)
    expect(done).toBe(false)
    await vi.advanceTimersByTimeAsync(mod.TIMEOUTS.Migrate - mod.TIMEOUTS.default)
    expect(done).toBe(true)
    const own = mod.api.get('Templates', null, { timeoutMs: 50 }).catch((e) => e)
    await vi.advanceTimersByTimeAsync(50)
    expect(await own).toMatchObject({ code: 'NETWORK', details: { timeout: true } })
  })

  it('frees the queue when a POST gets no answer in time', async () => {
    vi.useFakeTimers()
    let n = 0
    server((call, init) => (++n === 1
      ? new Promise((resolve, reject) => init.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError'))))
      : json({ ok: true, data: 'second' })))
    const first = mod.api.post('Records', {}, { timeoutMs: 100 }).catch((e) => e)
    const second = mod.api.post('Log', {})
    await vi.advanceTimersByTimeAsync(100)
    expect(await first).toMatchObject({ code: 'NETWORK', details: { timeout: true } })
    expect((await second).data).toBe('second')
    expect(sent).toHaveLength(2)
  })

  it('stops a call whose signal aborts', async () => {
    hanging()
    const ctrl = new AbortController()
    const p = mod.api.get('Job', { id: 'j1' }, { signal: ctrl.signal })
    ctrl.abort()
    await expect(p).rejects.toMatchObject({ code: 'ABORTED' })
    await expect(mod.api.get('Job', { id: 'j1' }, { signal: ctrl.signal })).rejects.toMatchObject({ code: 'ABORTED' })
    expect(sent).toHaveLength(1)
  })
})

describe('too many requests (HTTP 429, RATE_LIMITED)', () => {
  it('keeps the message of the server, the wait of details.retryAfter, and the new token of the answer', async () => {
    server(({ action }) => (action === 'Records'
      ? json({ ok: false, error: { code: 'RATE_LIMITED', message: 'Trop de requêtes : réessayez dans 12 s.', details: { retryAfter: 12 } }, meta: { csrfToken: 'after-429' } },
        { 'Retry-After': '12', 'X-CSRF-Token': 'after-429' }, 429)
      : json({ ok: true, data: {} })))
    await expect(mod.api.post('Records', {})).rejects.toMatchObject({ code: 'RATE_LIMITED', status: 429, message: 'Trop de requêtes : réessayez dans 12 s.', details: { retryAfter: 12 } })
    await mod.api.post('Log', {})
    expect(sent.map((c) => c.token)).toEqual(['boot-token', 'after-429'])
  })

  it('understands a 429 without JSON (proxy in front of the server): message of the interface with the wait of Retry-After', async () => {
    server(() => html(429, { headers: new Headers({ 'Content-Type': 'text/html', 'Retry-After': '30' }) }))
    const err = await mod.api.post('Jobs', {}).catch((e) => e)
    expect(err).toBeInstanceOf(mod.ApiError)
    expect(err).toMatchObject({ code: 'RATE_LIMITED', status: 429, details: { retryAfter: 30 } })
    expect(err.message).toContain('30')
    expect(err.message).not.toContain('HTTP 429')
    // no probe of the session: a 429 is not an expired session
    expect(sent.map((c) => c.action)).toEqual(['Jobs'])
    expect(parent.postMessage).not.toHaveBeenCalled()
  })

  it('without a wait given, still a message of the interface', async () => {
    server(() => json({ ok: false, error: { code: 'RATE_LIMITED' } }, {}, 429))
    const err = await mod.api.get('Templates').catch((e) => e)
    expect(err).toMatchObject({ code: 'RATE_LIMITED', status: 429, details: { retryAfter: null } })
    expect(err.message).not.toBe('')
    expect(err.message).not.toContain('{seconds}')
  })
})

describe('type of the body (security plan 2.5)', () => {
  it('declares every POST as JSON, with or without a body; GET declares none', async () => {
    const fetch = server(() => json({ ok: true, data: {} }))
    await mod.api.post('Records', { table: 'ca_objects', ids: [1] })
    await mod.api.post('EngineCheck')
    await mod.api.post('Log', { event: 'client.error', data: {} })
    await mod.api.get('Status')
    const calls = fetch.mock.calls.map(([url, init]) => [actionOf(url), init.method, init.headers['Content-Type']])
    expect(calls).toEqual([
      ['Records', 'POST', 'application/json'],
      ['EngineCheck', 'POST', 'application/json'],
      ['Log', 'POST', 'application/json'],
      ['Status', 'GET', undefined],
    ])
  })
})

describe('delay of the print jobs', () => {
  it('waits for Jobs and Job longer than the longest rendering of the server', async () => {
    mod.applyStatus({ settings: { pdfTimeoutSeconds: 1800 } })
    expect(mod.jobTimeout()).toBe((1800 + 120) * 1000)
    mod.applyStatus({ settings: { pdfTimeoutSeconds: 30 } })
    expect(mod.jobTimeout()).toBe(150 * 1000)
  })

  it('waits 7 minutes when pdfTimeoutSeconds is unknown', () => {
    mod.applyStatus({ settings: {} })
    expect(mod.jobTimeout()).toBe(7 * 60 * 1000)
  })

  it('applies it to GET Job: no abandon before the end of a rendering of the server', async () => {
    vi.useFakeTimers()
    mod.applyStatus({ settings: { pdfTimeoutSeconds: 300 } })
    server((call, init) => new Promise((resolve, reject) => init.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))))
    let done = false
    mod.api.get('Job', { id: 'j1' }).catch(() => { done = true })
    await vi.advanceTimersByTimeAsync(300 * 1000)
    expect(done).toBe(false)
    await vi.advanceTimersByTimeAsync(120 * 1000)
    expect(done).toBe(true)
  })
})
