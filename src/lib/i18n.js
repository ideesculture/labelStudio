// Source strings are English; src/locale/<lang>/ translates them, with a fallback to the source. The language is fixed at
// load time: LABELSTUDIO_BOOT.locale (e.g. "fr_FR"), otherwise that of the browser
import { DICTIONARIES } from '../locale/index.js'
import { readHostBoot } from './hostBoot.js'

// English has no dictionary; its Intl locale
const SOURCE_LANG = 'en'
const SOURCE_INTL = 'en-GB'

function detect() {
  const boot = readHostBoot()
  // ?lang=xx forces a language, except in the plugin build
  const forced = import.meta.env.MODE !== 'production' && typeof location !== 'undefined' ? new URLSearchParams(location.search).get('lang') : null
  return String(forced || (boot && boot.locale) || (typeof navigator !== 'undefined' && navigator.language) || SOURCE_LANG)
}

// "fr_FR" -> "fr-FR". English always uses SOURCE_INTL: the host page sends en_US for every non-French user, who must
// keep day/month/year dates and a 24-hour clock
function intlTag(raw, language) {
  if (language === SOURCE_LANG) return SOURCE_INTL
  const tag = raw.replace(/_/g, '-')
  if (tag.slice(0, 2).toLowerCase() === language && tag.length > 2) {
    try {
      return Intl.getCanonicalLocales(tag)[0]
    } catch {
      // not a valid tag ("fr_FR.UTF-8"…)
    }
  }
  return language
}

const detected = detect()
const code = detected.slice(0, 2).toLowerCase()

export const lang = DICTIONARIES[code] ? code : SOURCE_LANG
/** BCP 47 tag for Intl and toLocaleString. */
export const intlLocale = intlTag(detected, lang)

const dict = DICTIONARIES[lang] || {}
const plurals = new Intl.PluralRules(intlLocale)

const has = (source) => Object.prototype.hasOwnProperty.call(dict, source)
const fill = (text, vars) => (vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : text)

/** t('{n} labels on {p} pages', { n: 12, p: 2 }) */
export function t(source, vars = null) {
  const entry = has(source) ? dict[source] : source
  // plural forms (see tn): the general one
  return fill(typeof entry === 'object' ? entry.other : entry, vars)
}

/**
 * Picks one of two English source strings by the plural rules of the language ({n} is the count).
 * A language with more forms translates the second one with an object { few, many, other }.
 */
export function tn(one, many, n, vars = null) {
  const category = plurals.select(n)
  const source = category === 'one' ? one : many
  const entry = has(source) ? dict[source] : source
  const text = typeof entry === 'object' ? entry[category] ?? entry.other : entry
  return fill(text, { n, ...(vars || {}) })
}

if (typeof document !== 'undefined') document.documentElement.lang = lang
