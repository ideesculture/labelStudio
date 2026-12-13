// Dialogue with the Providence page that opened the application (CONTRAT.md § g.5, postMessage protocol v1).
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
/** Function called before closing; returns false (or a promise of false) to cancel. */
export function setCloseGuard(fn) { closeGuard = fn }

const closeHooks = new Set()
/**
 * Function called when the user leaves the application explicitly: closing (closeApp, after the guard; also the
 * close request of the host page) or going back to a Providence page (navigateTo). Returns the function that
 * removes it.
 */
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

/** Closes the application: close message in the iframe, otherwise window or return URL. */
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

/** Goes to a Providence URL (path starting with /). */
export function navigateTo(url) {
  if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return
  runCloseHooks()
  if (embedded) postToParent('navigate', { url })
  else location.href = url
}

/** Answers the close request of the parent page, in an iframe (startup.js); returns the function that stops listening. */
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
