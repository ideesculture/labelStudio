// Dialogue avec la page Providence qui a ouvert l'application (CONTRAT.md § g.5, protocole postMessage v1).
const NS = 'labelstudio'
const V = 1

export const embedded = typeof window !== 'undefined' && window.parent !== window

export function postToParent(type, data = {}) {
  if (!embedded) return
  try {
    window.parent.postMessage({ ns: NS, v: V, type, ...data }, location.origin)
  } catch { /* parent d'une autre origine : rien à faire */ }
}

let closeGuard = null
/** Fonction appelée avant fermeture ; renvoie false (ou une promesse de false) pour annuler. */
export function setCloseGuard(fn) { closeGuard = fn }

/** Ferme l'application : message close dans l'iframe, sinon fenêtre ou adresse de retour. */
export async function closeApp({ refresh = false, force = false } = {}) {
  if (!force && closeGuard && (await closeGuard()) === false) return false
  if (embedded) {
    postToParent('close', { refresh })
    return true
  }
  const boot = window.LABELSTUDIO_BOOT || {}
  let sameOrigin = false
  try { sameOrigin = !!window.opener && window.opener.location.origin === location.origin } catch { sameOrigin = false }
  if (sameOrigin) {
    window.close()
    return true
  }
  const back = typeof boot.returnUrl === 'string' && boot.returnUrl.startsWith('/') ? boot.returnUrl : (boot.caUrlRoot || '') + '/index.php'
  location.href = back
  return true
}

/** Va à une adresse de Providence (chemin commençant par /). */
export function navigateTo(url) {
  if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return
  if (embedded) postToParent('navigate', { url })
  else location.href = url
}

if (embedded) {
  window.addEventListener('message', (ev) => {
    if (ev.origin !== location.origin || ev.source !== window.parent) return
    const m = ev.data
    if (!m || m.ns !== NS || m.v !== V) return
    if (m.type === 'close-request') closeApp()
  })
}
