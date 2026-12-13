// Client of the plugin API (CONTRAT.md § e, openapi.yaml). Active only when the plugin host page
// provides window.LABELSTUDIO_BOOT; without it, the application runs as a demo (simulated data).
import { reactive } from 'vue'
import { postToParent } from './host'
import { t } from './i18n'

const hostBoot = typeof window !== 'undefined' ? window.LABELSTUDIO_BOOT || null : null

/**
 * Start-up state of the plugin: copy of LABELSTUDIO_BOOT written by the host page (null without it), refreshed by
 * the answers of Status (applyStatus, installation screen). Single source of the schema and engine states, the
 * rights, the user and the settings; the object of the host page itself is never changed.
 */
export const boot = hostBoot ? reactive({ ...hostBoot }) : null
export const apiMode = !!(boot && boot.apiBase)

/** Applies an answer of Status, or a part of it ({ engine }), to the start-up state. */
export function applyStatus(data) {
  if (boot) Object.assign(boot, data)
}

export class ApiError extends Error {
  constructor(code, message, status = 0, details = null) {
    super(message)
    this.code = code
    this.status = status
    this.details = details
  }
}

let sessionExpired = false
function expired() {
  if (!sessionExpired) {
    sessionExpired = true
    postToParent('session-expired')
  }
  return new ApiError('SESSION_EXPIRED', t('Your CollectiveAccess session has expired: please log in again.'), 401)
}

async function call(method, action, { query = null, body = null } = {}) {
  if (!apiMode) throw new ApiError('NOT_AVAILABLE', t('Plugin API unavailable (demo).'))
  let url = boot.apiBase.replace(/\/$/, '') + '/' + action
  if (query) {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(query)) if (v !== null && v !== undefined) q.append(k, String(v))
    const s = q.toString()
    if (s) url += '?' + s
  }
  const headers = { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
  if (method === 'POST') {
    headers['Content-Type'] = 'application/json'
    headers['X-CSRF-Token'] = boot.csrfToken || ''
  }
  let res
  try {
    res = await fetch(url, { method, headers, credentials: 'same-origin', body: body === null ? undefined : JSON.stringify(body) })
  } catch (e) {
    throw new ApiError('NETWORK', t('The server is not responding.'), 0)
  }
  const type = res.headers.get('Content-Type') || ''
  if (!type.includes('application/json')) throw expired()
  let json
  try { json = await res.json() } catch { throw expired() }
  if (!json || json.ok !== true) {
    const e = (json && json.error) || {}
    if (e.code === 'SESSION_EXPIRED') throw expired()
    throw new ApiError(e.code || 'INTERNAL', e.message || t('Server error.'), res.status, e.details || null)
  }
  return { data: json.data, meta: json.meta || null, status: res.status }
}

export const api = {
  get: (action, query) => call('GET', action, { query }),
  post: (action, body) => call('POST', action, { body: body || {} }),
}

/** Logs a browser error (without blocking). */
export function logClientError(message, data = {}) {
  if (!apiMode) return
  api.post('Log', { event: 'client.error', data: { ...data, message: String(message).slice(0, 500) } }).catch(() => {})
}
