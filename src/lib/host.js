// postMessage protocol v1 with the Providence page that opened the application
import { readHostBoot } from './hostBoot'

const NS = 'labelstudio'
const V = 1

export const embedded = typeof window !== 'undefined' && window.parent !== window

export function postToParent(type, data = {}) {
  if (!embedded) return
  try {
    window.parent.postMessage({ ns: NS, v: V, type, ...data }, location.origin)
  } catch { /* parent from another origin: nothing to do */ }
}

let closeGuard = null
/** fn returns false (or a promise of false) to cancel the closing. */
export function setCloseGuard(fn) { closeGuard = fn }

const closeHooks = new Set()
/** Called on an explicit leave only: closing (after the guard) or going to a Providence page. Returns its removal. */
export function onClose(fn) {
  closeHooks.add(fn)
  return () => closeHooks.delete(fn)
}

function runCloseHooks() {
  for (const fn of closeHooks) {
    try {
      fn()
    } catch {
      // a hook never prevents leaving
    }
  }
}

/** In an iframe, posts the close message; otherwise closes the window or goes to the return URL. */
export async function closeApp({ refresh = false, force = false } = {}) {
  if (!force && closeGuard && (await closeGuard()) === false) return false
  runCloseHooks()
  if (embedded) {
    postToParent('close', { refresh })
    return true
  }
  const boot = readHostBoot() || {}
  let sameOrigin
  try { sameOrigin = !!window.opener && window.opener.location.origin === location.origin } catch { sameOrigin = false }
  if (sameOrigin) {
    window.close()
    return true
  }
  const back = typeof boot.returnUrl === 'string' && boot.returnUrl.startsWith('/') ? boot.returnUrl : (boot.caUrlRoot || '') + '/index.php'
  location.href = back
  return true
}

/** url: path starting with /. */
export function navigateTo(url) {
  if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return
  runCloseHooks()
  if (embedded) postToParent('navigate', { url })
  else location.href = url
}

/** Answers the close request of the parent page; returns the function that stops listening. */
export function initHost() {
  if (!embedded) return () => {}
  const onMessage = (ev) => {
    if (ev.origin !== location.origin || ev.source !== window.parent) return
    const m = ev.data
    if (!m || m.ns !== NS || m.v !== V) return
    if (m.type === 'close-request') closeApp()
  }
  window.addEventListener('message', onMessage)
  return () => window.removeEventListener('message', onMessage)
}
