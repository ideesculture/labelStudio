// Tablet detection, aligned with the Comodo tablet theme:
// - ?appareil=tablette | ordinateur forces the mode (demo, development; not in the plugin build: the host page never
//   sets it);
// - cookie comodo_appareil=tablette | ordinateur, written by the Comodo theme of the Providence instance (contract);
// - user agent of the Samsung Galaxy Tab Active5 (SM-X30x), or its client hint model.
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

/** Device in use; computer until initDevice has run. */
export const device = reactive({ tablet: false, source: null })

/** Detects the device (startup.js, before the router, which sends tablets to the print screen). */
export function initDevice() {
  Object.assign(device, detect())
  // Client hint (Sec-CH-UA-Model) when the user agent string is reduced
  if (!device.source && navigator.userAgentData?.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['model'])
      .then((v) => { if (TABLET_MODEL.test(v.model || '')) Object.assign(device, { tablet: true, source: 'client hint' }) })
      .catch(() => {})
  }
}
