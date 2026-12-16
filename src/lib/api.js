// Client of the plugin API; without the start-up data of the host page (lib/hostBoot.js), the application is a demo
import { reactive } from 'vue'
import { postToParent } from './host'
import { loadHostBoot } from './hostBoot'
import { t } from './i18n'

// Recent Providence versions accept a token once (singleUse, set after a first refusal), older ones several times.
// A POST refused with CSRF_INVALID did not run: it is sent again once, with a token read from Status
const csrf = { token: '', uses: 0, singleUse: false }

const { boot: hostBoot, error: hostBootError } = loadHostBoot()

/** Why the start-up data was refused (the application does not start), or null. */
export const bootError = hostBootError

/** Start-up data of the host page (null without it), refreshed by Status. The CSRF token stays in csrf only. */
export const boot = hostBoot ? reactive(withoutToken(hostBoot)) : null
export const apiMode = !!(boot && boot.apiBase)

function withoutToken(data) {
  const { csrfToken, ...rest } = data
  takeToken(csrfToken)
  return rest
}

/** data: an answer of Status, or a part of it ({ engine }). */
export function applyStatus(data) {
  if (boot && data) Object.assign(boot, withoutToken(data))
}

export class ApiError extends Error {
  constructor(code, message, status = 0, details = null) {
    super(message)
    this.code = code
    this.status = status
    this.details = details
  }
}

/** In ms; then ApiError NETWORK with details.timeout. */
export const TIMEOUTS = {
  default: 60 * 1000,
  Records: 3 * 60 * 1000,
  EngineCheck: 3 * 60 * 1000,
  Migrate: 5 * 60 * 1000,
  // up to 5 MB (images)
  TemplateSave: 3 * 60 * 1000,
  TemplateDuplicate: 2 * 60 * 1000,
  // both may render the job within the request; used when pdfTimeoutSeconds is unknown, see jobTimeout()
  Jobs: 7 * 60 * 1000,
  Job: 7 * 60 * 1000,
}

// Nothing changes on the server: no doubt about what was done after a timeout
const READ_ONLY_POSTS = new Set(['Records', 'Log'])
/** Longest rendering of the server (pdfTimeoutSeconds), plus 60 s to read the records and 60 s of margin. */
export function jobTimeout() {
  const seconds = Number(boot?.settings?.pdfTimeoutSeconds)
  if (!Number.isInteger(seconds) || seconds <= 0) return TIMEOUTS.Jobs
  return Math.max(TIMEOUTS.default, (seconds + 120) * 1000)
}
const timeoutFor = (action) => (action === 'Jobs' || action === 'Job' ? jobTimeout() : TIMEOUTS[action] || TIMEOUTS.default)

let sessionExpired = false
function expired() {
  if (!sessionExpired) {
    sessionExpired = true
    postToParent('session-expired')
  }
  return new ApiError('SESSION_EXPIRED', t('Your CollectiveAccess session has expired: please log in again.'), 401)
}

const isRedirect = (res) => res.type === 'opaqueredirect' || !!res.redirected
const contentType = (res) => res.headers.get('Content-Type') || ''
const deniedWithoutJson = (res) => (res.status === 401 || res.status === 403) && !contentType(res).includes('application/json')

/**
 * HTTP 429: the wait comes from details.retryAfter or the Retry-After header (s). A proxy may answer without JSON:
 * the message is then that of the interface.
 */
function rateLimited(res, details, serverMessage) {
  const header = res.headers.get('Retry-After')
  const given = Number.isInteger(details?.retryAfter) ? details.retryAfter : /^\d{1,5}$/.test(String(header || '').trim()) ? Number(header) : null
  const seconds = given !== null && given > 0 ? given : null
  const message = serverMessage
    || (seconds !== null ? t('Too many requests: please try again in {seconds} s.', { seconds }) : t('Too many requests: please try again in a moment.'))
  return new ApiError('RATE_LIMITED', message, 429, { ...(details || {}), retryAfter: seconds })
}

function badResponse(status) {
  return new ApiError('BAD_RESPONSE', t('The server sent an unexpected answer (HTTP {status}). Try again in a moment.', { status: status || 0 }), status || 0)
}

const PROBE_TIMEOUT_MS = 15 * 1000

/** One GET Status, never followed by another. True for a redirection (login page) or a 401/403 without JSON. */
async function sessionGone(signal) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), PROBE_TIMEOUT_MS)
  const onAbort = () => ctrl.abort()
  if (signal) signal.addEventListener('abort', onAbort, { once: true })
  try {
    const res = await fetch(url('Status'), {
      method: 'GET', headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' },
      credentials: 'same-origin', redirect: 'manual', signal: ctrl.signal,
    })
    return isRedirect(res) || deniedWithoutJson(res)
  } catch {
    return false
  } finally {
    clearTimeout(timer)
    if (signal) signal.removeEventListener('abort', onAbort)
  }
}

/**
 * The API never redirects: a redirection (login page, single sign-on) means an expired session. A 401/403 without JSON
 * may come from a firewall in front of the server: a probe of Status must confirm the expiry.
 */
async function notJson(res, signal) {
  if (isRedirect(res)) return expired()
  if (res.status === 429) return rateLimited(res, null, '')
  if (deniedWithoutJson(res) && (await sessionGone(signal))) return expired()
  return badResponse(res.status)
}

function takeToken(token) {
  if (typeof token === 'string' && token && token !== csrf.token) Object.assign(csrf, { token, uses: 0 })
}

// null if none
function tokenOf(res, json, action) {
  return res.headers.get('X-CSRF-Token') || json?.meta?.csrfToken || (action === 'Status' ? json?.data?.csrfToken : null) || null
}

async function renewToken() {
  const answer = await exchange('GET', 'Status', url('Status'))
  if (answer.json?.ok !== true || !tokenOf(answer.res, answer.json, 'Status')) {
    throw new ApiError('CSRF_INVALID', t('The security token could not be renewed: reload the page.'), answer.res.status || 0)
  }
}

// POST requests leave one at a time, since a token must never be sent by two at once. Waiting ones leave by priority,
// then in order of arrival. background: readings and logs nobody waits for
const PRIORITIES = { cancel: 0, user: 1, background: 2 }
const waiting = [] // { rank, order, start }
let postRunning = false
let arrivals = 0

// The next request starts whatever happens to this one: the queue can never stay blocked
function runPost(task) {
  postRunning = true
  const run = task()
  run.then(nextPost, nextPost)
  return run
}

function nextPost() {
  postRunning = false
  if (!waiting.length) return
  waiting.sort((x, y) => x.rank - y.rank || x.order - y.order)
  waiting.shift().start()
}

/** task: async function. */
function inPostQueue(priority, task) {
  if (!postRunning) return runPost(task)
  return new Promise((resolve, reject) => {
    waiting.push({ rank: PRIORITIES[priority], order: arrivals++, start: () => runPost(task).then(resolve, reject) })
  })
}

async function sendPost(action, body) {
  if (csrf.singleUse && csrf.uses > 0) await renewToken()
  // reused: already sent by an earlier POST that got no new token
  const reused = csrf.uses > 0
  csrf.uses++
  const answer = await exchange('POST', action, url(action), { body, token: csrf.token })
  return { ...answer, reused }
}

async function post(action, body) {
  let answer = await sendPost(action, body)
  if (answer.json?.error?.code === 'CSRF_INVALID') {
    if (answer.reused) csrf.singleUse = true
    await renewToken()
    answer = await sendPost(action, body)
  }
  return answer
}

function url(action, query = null) {
  let out = boot.apiBase.replace(/\/$/, '') + '/' + action
  if (query) {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(query)) if (v !== null && v !== undefined) q.append(k, String(v))
    const s = q.toString()
    if (s) out += '?' + s
  }
  return out
}

/**
 * One request, never retried. Takes the new CSRF token before the next POST leaves. Returns { res, json }, or throws
 * an ApiError (NETWORK, ABORTED, SESSION_EXPIRED, BAD_RESPONSE).
 */
async function exchange(method, action, target, { body = undefined, token = '', signal = null } = {}) {
  if (signal && signal.aborted) throw failure(false, signal)
  const ctrl = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    ctrl.abort()
  }, timeoutFor(action))
  const onAbort = () => ctrl.abort()
  if (signal) signal.addEventListener('abort', onAbort, { once: true })
  const headers = { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
  if (method === 'POST') {
    headers['Content-Type'] = 'application/json'
    headers['X-CSRF-Token'] = token
  }
  try {
    let res
    try {
      // redirections: see notJson
      res = await fetch(target, { method, headers, credentials: 'same-origin', redirect: 'manual', body, signal: ctrl.signal })
    } catch {
      throw failure(timedOut, signal)
    }
    if (!contentType(res).includes('application/json')) throw await notJson(res, signal)
    let json
    try {
      json = await res.json()
    } catch {
      if (timedOut || (signal && signal.aborted)) throw failure(timedOut, signal)
      throw badResponse(res.status)
    }
    takeToken(tokenOf(res, json, action))
    return { res, json }
  } finally {
    clearTimeout(timer)
    if (signal) signal.removeEventListener('abort', onAbort)
  }
}

function failure(timedOut, signal) {
  if (timedOut) return new ApiError('NETWORK', t('The server did not answer in time.'), 0, { timeout: true })
  if (signal && signal.aborted) return new ApiError('ABORTED', t('Request cancelled.'), 0)
  return new ApiError('NETWORK', t('The server is not responding.'), 0)
}

// Without an answer in time, a POST that changes something may have been carried out
function maybeDone(err, action) {
  if (err?.code !== 'NETWORK' || !err.details?.timeout || READ_ONLY_POSTS.has(action)) return err
  return new ApiError('NETWORK', t('The server did not answer in time: the operation may have been carried out. Check before trying again.'), 0,
    { timeout: true, maybeDone: true })
}

async function call(method, action, { query = null, body = null, signal = null, priority = 'user' }) {
  if (!apiMode) throw new ApiError('NOT_AVAILABLE', t('Plugin API unavailable (demo).'))
  let answer
  if (method === 'POST') {
    // before the queue: a body that cannot be serialized holds no other request
    let text
    try {
      text = JSON.stringify(body)
    } catch {
      throw new ApiError('BAD_REQUEST', t('The data to send could not be prepared.'), 0)
    }
    try {
      answer = await inPostQueue(priority, () => post(action, text))
    } catch (e) {
      throw maybeDone(e, action)
    }
  } else {
    answer = await exchange('GET', action, url(action, query), { signal })
  }
  const { res, json } = answer
  if (!json || json.ok !== true) {
    const e = (json && json.error) || {}
    if (e.code === 'SESSION_EXPIRED') throw expired()
    if (e.code === 'RATE_LIMITED' || res.status === 429) throw rateLimited(res, e.details || null, e.message || '')
    throw new ApiError(e.code || 'INTERNAL', e.message || t('Server error.'), res.status, e.details || null)
  }
  // the session is valid (again, after a new login)
  sessionExpired = false
  return { data: json.data, meta: json.meta || null }
}

/** options: signal of a GET (AbortSignal), priority of a POST (see PRIORITIES) */
export const api = {
  get: (action, query = null, options = {}) => call('GET', action, { ...options, query }),
  post: (action, body = null, options = {}) => call('POST', action, { ...options, body: body || {} }),
}

/** Does not block. */
export function logClientError(message, data = {}) {
  if (!apiMode) return
  api.post('Log', { event: 'client.error', data: { ...data, message: String(message).slice(0, 500) } }, { priority: 'background' }).catch(() => {})
}
