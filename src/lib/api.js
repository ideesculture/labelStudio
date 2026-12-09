// Client de l'API du greffon (CONTRAT.md § e, openapi.yaml). Actif seulement quand la page hôte du greffon
// fournit window.LABELSTUDIO_BOOT ; sans elle, l'application tourne en démonstration (données simulées).
import { postToParent } from './host'

export const boot = typeof window !== 'undefined' ? window.LABELSTUDIO_BOOT || null : null
export const apiMode = !!(boot && boot.apiBase)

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
  return new ApiError('SESSION_EXPIRED', 'Votre session CollectiveAccess a expiré : reconnectez-vous.', 401)
}

async function call(method, action, { query = null, body = null } = {}) {
  if (!apiMode) throw new ApiError('NOT_AVAILABLE', 'API du greffon indisponible (démonstration).')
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
    throw new ApiError('NETWORK', 'Le serveur ne répond pas.', 0)
  }
  const type = res.headers.get('Content-Type') || ''
  if (!type.includes('application/json')) throw expired()
  let json
  try { json = await res.json() } catch { throw expired() }
  if (!json || json.ok !== true) {
    const e = (json && json.error) || {}
    if (e.code === 'SESSION_EXPIRED') throw expired()
    throw new ApiError(e.code || 'INTERNAL', e.message || 'Erreur du serveur.', res.status, e.details || null)
  }
  return { data: json.data, meta: json.meta || null, status: res.status }
}

export const api = {
  get: (action, query) => call('GET', action, { query }),
  post: (action, body) => call('POST', action, { body: body || {} }),
}

/** Journalise une erreur du navigateur (sans bloquer). */
export function logClientError(message, data = {}) {
  if (!apiMode) return
  api.post('Log', { event: 'client.error', data: { ...data, message: String(message).slice(0, 500) } }).catch(() => {})
}
