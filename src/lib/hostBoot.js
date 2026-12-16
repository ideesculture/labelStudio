// Start-up data of the host page: JSON data element (allowed by a strict CSP), or window.LABELSTUDIO_BOOT of older host
// pages. Its addresses must be of the page origin, so that the CSRF token cannot leave for another one. The element is
// protected from DOM clobbering, and refused when its id is duplicated

export const BOOT_ELEMENT_ID = 'labelstudio-boot'

const SAME_ORIGIN_KEYS = ['apiBase', 'assetsBase', 'printBase', 'fontsBase', 'returnUrl', 'caUrlRoot']

class BootError extends Error {}

const isPlainObject = (v) => Object.prototype.toString.call(v) === '[object Object]'

// Through Document.prototype: a named element cannot replace its methods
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
    // blob:, data:, javascript:… refused
    if (!target || !['http:', 'https:'].includes(target.protocol) || target.origin !== location.origin) {
      throw new BootError(key + ' is not an address of this site')
    }
  }
  return data
}

/** { boot, error }. boot: null in the demo or when refused; error: technical reason of the refusal, else null. */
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

export function readHostBoot() {
  return loadHostBoot().boot
}
