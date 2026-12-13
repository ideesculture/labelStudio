// Interface translation. Source strings in the code are English; a dictionary per language maps them to
// their translation (src/locale/<lang>/, listed by src/locale/index.js). A missing entry falls back to the English
// source string. The language is fixed at load time: the Providence UI locale given by the plugin host page
// (LABELSTUDIO_BOOT.locale, e.g. "fr_FR"), otherwise the browser language (stand-alone demo).
import { DICTIONARIES } from '../locale/index.js'
import { readHostBoot } from './hostBoot.js'

// English is the source language: no dictionary. Its Intl locale when no region is known.
const SOURCE_LANG = 'en'
const SOURCE_INTL = 'en-GB'

function detect() {
  const boot = readHostBoot()
  // ?lang=xx in the address forces a language (demo, checks); not in the plugin build, whose language is that of
  // the Providence user (the host page never sets it)
  const forced = import.meta.env.MODE !== 'production' && typeof location !== 'undefined' ? new URLSearchParams(location.search).get('lang') : null
  return String(forced || (boot && boot.locale) || (typeof navigator !== 'undefined' && navigator.language) || SOURCE_LANG)
}

// BCP 47 tag of the detected locale ("fr_FR" -> "fr-FR") when it is of the language in use, otherwise the
// language alone. English, the source language, always uses SOURCE_INTL: the host page sends en_US for every
// non-French user, and the interface keeps day/month/year dates and a 24-hour clock for them
function intlTag(raw, language) {
  if (language === SOURCE_LANG) return SOURCE_INTL
  const tag = raw.replace(/_/g, '-')
  if (tag.slice(0, 2).toLowerCase() === language && tag.length > 2) {
    try {
      return Intl.getCanonicalLocales(tag)[0]
    } catch {
      // not a valid tag ("fr_FR.UTF-8"…): the language alone
    }
  }
  return language
}

const detected = detect()
const code = detected.slice(0, 2).toLowerCase()

/** Two-letter language code in use ("en" when no dictionary exists for the detected language). */
export const lang = DICTIONARIES[code] ? code : SOURCE_LANG
/** BCP 47 tag for Intl and toLocaleString calls, derived from the detected locale. */
export const intlLocale = intlTag(detected, lang)

const dict = DICTIONARIES[lang] || {}
const plurals = new Intl.PluralRules(intlLocale)

const has = (source) => Object.prototype.hasOwnProperty.call(dict, source)
const fill = (text, vars) => (vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : text)

/**
 * Translate an English source string. Placeholders are written {name} and replaced from vars:
 * t('{n} labels on {p} pages', { n: 12, p: 2 }).
 */
export function t(source, vars = null) {
  const entry = has(source) ? dict[source] : source
  // plural forms given by category (see tn): the general one
  return fill(typeof entry === 'object' ? entry.other : entry, vars)
}

/**
 * Plural helper: picks one of two English source strings from a count ({n} is the count), by the plural rules of
 * the language in use (Intl.PluralRules): the first one for the category "one" (1 in English; 0 and 1 in French),
 * the second one otherwise. A language with more forms translates the second source string with an object
 * { few, many, other } of its categories; a plain string serves every category.
 */
export function tn(one, many, n, vars = null) {
  const category = plurals.select(n)
  const source = category === 'one' ? one : many
  const entry = has(source) ? dict[source] : source
  const text = typeof entry === 'object' ? entry[category] ?? entry.other : entry
  return fill(text, { n, ...(vars || {}) })
}

if (typeof document !== 'undefined') document.documentElement.lang = lang
