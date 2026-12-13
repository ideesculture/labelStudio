// Start-up data written by the plugin host page (CONTRAT.md § g). Read from a JSON data element
// <script type="application/json" id="labelstudio-boot">, which a strict Content Security Policy allows (no inline
// script runs); otherwise from the global window.LABELSTUDIO_BOOT written by an inline script, as the host pages
// written before that element do. Without either: stand-alone demo (development server, demo build); the plugin
// build refuses to start.
//
// Defence in depth: the addresses of the data (API, assets, return) must be of the origin of the page, so that the
// CSRF token and the requests can never leave for another origin; the element is looked for without trusting
// named properties of the document (DOM clobbering), and refused when several elements carry its id.

/** Id of the JSON data element of the host page. */
export const BOOT_ELEMENT_ID = 'labelstudio-boot'

// Addresses of the start-up data: same origin as the page (relative or absolute)
const SAME_ORIGIN_KEYS = ['apiBase', 'assetsBase', 'printBase', 'fontsBase', 'returnUrl', 'caUrlRoot']

class BootError extends Error {}

const isPlainObject = (v) => Object.prototype.toString.call(v) === '[object Object]'

// The element, read through the methods of Document.prototype (a named element cannot replace them)
function readElement() {
  const found = Document.prototype.querySelectorAll.call(document, '[id="' + BOOT_ELEMENT_ID + '"]')
  if (found.length === 0) return null
  if (found.length > 1) throw new BootError('several elements carry the id ' + BOOT_ELEMENT_ID)
  const el = found[0]
  if (el.tagName !== 'SCRIPT' || el.getAttribute('type') !== 'application/json') throw new BootError('the element ' + BOOT_ELEMENT_ID + ' is not a JSON data script')
  let data
  try {
    data = JSON.parse(el.textContent || '')
  } catch {
    throw new BootError('the element ' + BOOT_ELEMENT_ID + ' does not hold valid JSON')
  }
  if (!isPlainObject(data)) throw new BootError('the element ' + BOOT_ELEMENT_ID + ' does not hold an object')
  return data
}

function checkOrigins(data) {
  for (const key of SAME_ORIGIN_KEYS) {
    const value = data[key]
    if (value === undefined || value === null) continue
    let target
    try {
      target = typeof value === 'string' ? new URL(value, location.href) : null
    } catch {
      target = null
    }
    // http(s) only (blob:, data:, javascript:… refused), of the origin of the page
    if (!target || !['http:', 'https:'].includes(target.protocol) || target.origin !== location.origin) {
      throw new BootError(key + ' is not an address of this site')
    }
  }
  return data
}

/**
 * Start-up data of the host page: { boot, error }. boot: the object (null in the demo or when refused); error:
 * why it was refused (technical text, for the error screen and the console), null otherwise.
 */
export function loadHostBoot() {
  if (typeof document === 'undefined' || typeof location === 'undefined') return { boot: null, error: null }
  try {
    let data = readElement()
    if (!data) {
      const legacy = typeof window !== 'undefined' ? window.LABELSTUDIO_BOOT : undefined
      if (legacy !== undefined && legacy !== null && !isPlainObject(legacy)) throw new BootError('window.LABELSTUDIO_BOOT is not an object')
      data = legacy || null
    }
    if (!data) {
      if (import.meta.env.MODE === 'production') throw new BootError('no start-up data from the host page')
      return { boot: null, error: null }
    }
    return { boot: checkOrigins(data), error: null }
  } catch (e) {
    if (e instanceof BootError) return { boot: null, error: e.message }
    throw e
  }
}

/** Start-up object of the host page (a plain object), or null (demo, or refused). Read again at every call. */
export function readHostBoot() {
  return loadHostBoot().boot
}
