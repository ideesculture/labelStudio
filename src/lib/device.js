// Tablet detection, by the first that answers: ?appareil=tablette | ordinateur (not in the plugin build), the cookie
// comodo_appareil of the Comodo theme of Providence, the user agent of the Galaxy Tab Active5 (SM-X30x)
import { reactive } from 'vue'

const TABLET_MODEL = /SM-X30\d/i

function readCookie(name) {
  try {
    const c = document.cookie.split(';').map((s) => s.trim()).find((s) => s.startsWith(name + '='))
    return c ? decodeURIComponent(c.slice(name.length + 1)) : null
  } catch {
    return null // cookies refused (sandboxed frame) or badly encoded value
  }
}

function detect() {
  const forced = import.meta.env.MODE !== 'production' ? new URLSearchParams(location.search).get('appareil') : null
  if (forced === 'tablette' || forced === 'ordinateur') return { tablet: forced === 'tablette', source: 'parameter' }
  const cookie = readCookie('comodo_appareil')
  if (cookie === 'tablette' || cookie === 'ordinateur') return { tablet: cookie === 'tablette', source: 'cookie' }
  if (TABLET_MODEL.test(navigator.userAgent)) return { tablet: true, source: 'user-agent' }
  return { tablet: false, source: null }
}

/** Computer until initDevice has run. */
export const device = reactive({ tablet: false, source: null })

export function initDevice() {
  Object.assign(device, detect())
  // when the user agent string is reduced
  if (!device.source && navigator.userAgentData?.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['model'])
      .then((v) => { if (TABLET_MODEL.test(v.model || '')) Object.assign(device, { tablet: true, source: 'client hint' }) })
      .catch(() => {})
  }
}
