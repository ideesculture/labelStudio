// Interface translation. Source strings in the code are English; a dictionary per language maps them to
// their translation (src/locale/<lang>/). A missing entry falls back to the English source string.
// The language is fixed at load time: the Providence UI locale given by the plugin host page
// (LABELSTUDIO_BOOT.locale, e.g. "fr_FR"), otherwise the browser language (stand-alone demo).
import fr from '../locale/fr/index.js'

const DICTIONARIES = { fr }

function detect() {
  const boot = typeof window !== 'undefined' ? window.LABELSTUDIO_BOOT || null : null
  // ?lang=xx in the address forces a language (demo, checks)
  const forced = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('lang') : null
  const raw = forced || (boot && boot.locale) || (typeof navigator !== 'undefined' && navigator.language) || 'en'
  return String(raw).slice(0, 2).toLowerCase()
}

/** Two-letter language code in use ("en" when no dictionary exists for the detected language). */
export const lang = DICTIONARIES[detect()] ? detect() : 'en'
/** BCP 47 tag for Intl and toLocaleString calls. */
export const intlLocale = { fr: 'fr-FR', en: 'en-GB' }[lang] || 'en-GB'

const dict = DICTIONARIES[lang] || {}

/**
 * Translate an English source string. Placeholders are written {name} and replaced from vars:
 * t('{n} labels on {p} pages', { n: 12, p: 2 }).
 */
export function t(source, vars = null) {
  let out = Object.prototype.hasOwnProperty.call(dict, source) ? dict[source] : source
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
  return out
}

/** Plural helper: picks one of two source strings from a count, then translates it ({n} is the count). */
export function tn(one, many, n, vars = null) {
  return t(n === 1 || n === 0 && lang === 'fr' ? one : many, { n, ...(vars || {}) })
}

if (typeof document !== 'undefined') document.documentElement.lang = lang
