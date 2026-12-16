// postMessage protocol v1 with the Providence page that opened the application
import { readHostBoot } from './hostBoot'

const NS = 'labelstudio'
const V = 1

const embedded = window.parent !== window

export function postToParent(type, data = {}) {
  if (!embedded) return
  try {
    window.parent.postMessage({ ns: NS, v: V, type, ...data }, location.origin)
  } catch { /* parent from another origin: nothing to do */ }
}

let closeGuard = null
/** fn returns false to cancel the closing. */
export function setCloseGuard(fn) { closeGuard = fn }

let closeHook = null
/** Called on an explicit leave only: closing (after the guard) or going to a Providence page. */
export function onClose(fn) { closeHook = fn }

/** In an iframe, posts the close message; otherwise closes the window or goes to the return URL. */
export function closeApp() {
  if (closeGuard && !closeGuard()) return
  closeHook?.()
  if (embedded) {
    postToParent('close')
    return
  }
  const boot = readHostBoot() || {}
  let sameOrigin
  try { sameOrigin = !!window.opener && window.opener.location.origin === location.origin } catch { sameOrigin = false }
  if (sameOrigin) {
    window.close()
    return
  }
  const back = typeof boot.returnUrl === 'string' && boot.returnUrl.startsWith('/') ? boot.returnUrl : (boot.caUrlRoot || '') + '/index.php'
  location.href = back
}

/** url: path starting with /. */
export function navigateTo(url) {
  if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return
  closeHook?.()
  if (embedded) postToParent('navigate', { url })
  else location.href = url
}

/** Answers the close request of the parent page. */
export function initHost() {
  if (!embedded) return
  window.addEventListener('message', (ev) => {
    if (ev.origin !== location.origin || ev.source !== window.parent) return
    const m = ev.data
    if (!m || m.ns !== NS || m.v !== V) return
    if (m.type === 'close-request') closeApp()
  })
}
