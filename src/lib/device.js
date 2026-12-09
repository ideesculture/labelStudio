// Tablet detection, aligned with the Comodo tablet theme:
// - ?appareil=tablette | ordinateur forces the mode (demo, tests);
// - cookie comodo_appareil=tablette | ordinateur;
// - user agent of the Samsung Galaxy Tab Active5 (SM-X30x), or its client hint model.
import { reactive } from 'vue'

const TABLET_MODEL = /SM-X30\d/i

function readCookie(name) {
  const c = document.cookie.split(';').map((s) => s.trim()).find((s) => s.startsWith(name + '='))
  return c ? decodeURIComponent(c.slice(name.length + 1)) : null
}

const forced = new URLSearchParams(location.search).get('appareil')
const cookie = readCookie('comodo_appareil')

function initial() {
  if (forced === 'tablette' || forced === 'ordinateur') return { tablet: forced === 'tablette', source: 'paramètre' }
  if (cookie === 'tablette' || cookie === 'ordinateur') return { tablet: cookie === 'tablette', source: 'cookie' }
  if (TABLET_MODEL.test(navigator.userAgent)) return { tablet: true, source: 'user-agent' }
  return { tablet: false, source: null }
}

export const device = reactive(initial())

// Client hint (Sec-CH-UA-Model) when the user agent string is reduced
if (!device.source && navigator.userAgentData?.getHighEntropyValues) {
  navigator.userAgentData.getHighEntropyValues(['model'])
    .then((v) => { if (TABLET_MODEL.test(v.model || '')) Object.assign(device, { tablet: true, source: 'client hint' }) })
    .catch(() => {})
}
