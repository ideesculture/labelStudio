// Every literal string given to t() or tn() in src/ must have its French translation (src/locale/fr/),
// with the same {placeholders}.
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import fr from '../src/locale/fr/index.js'

const SRC = path.resolve(__dirname, '../src')

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) return d.name === 'locale' ? [] : files(p)
    return /\.(js|vue)$/.test(d.name) ? [p] : []
  })
}

// Calls with literal strings: quote (group 1), content (group 2); for tn, second form in groups 3 and 4
const T_CALL = /(?<![\w$.])t\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1\s*[,)]/g
const TN_CALL = /(?<![\w$.])tn\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1\s*,\s*(['"`])((?:\\.|(?!\3)[^\\])*)\3/g

const unescape = (s) => s.replace(/\\(['"`\\])/g, '$1')
const placeholders = (s) =>
  [...String(s).matchAll(/\{(\w+)\}/g)]
    .map((m) => m[1])
    .sort()
    .join()

function sourceStrings() {
  const found = new Map() // string -> file where it is first used
  for (const f of files(SRC)) {
    // comments are left out (examples in documentation comments are not interface strings)
    const code = fs
      .readFileSync(f, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/^\s*\/\/.*$/gm, '')
    const add = (quote, s) => {
      // template literals with an interpolation are dynamic: not checked
      if (quote === '`' && s.includes('$' + '{')) return
      const key = unescape(s)
      if (!found.has(key)) found.set(key, path.relative(SRC, f))
    }
    for (const m of code.matchAll(T_CALL)) add(m[1], m[2])
    for (const m of code.matchAll(TN_CALL)) {
      add(m[1], m[2])
      add(m[3], m[4])
    }
  }
  return found
}

describe('French dictionary', () => {
  const strings = sourceStrings()

  it('finds the strings of the interface', () => {
    expect(strings.size).toBeGreaterThan(400)
  })

  it('translates every string given to t() and tn()', () => {
    const missing = [...strings].filter(([s]) => !Object.prototype.hasOwnProperty.call(fr, s)).map(([s, f]) => f + ': ' + s)
    expect(missing).toEqual([])
  })

  // Translations are shown as text, never as HTML (components/TextSlots.vue places markup around the {parts})
  it('holds no HTML markup', () => {
    const markup = /<\/?[a-z][^>]*>/i
    const withMarkup = Object.entries(fr)
      .filter(([k, v]) => markup.test(k) || markup.test(JSON.stringify(v)))
      .map(([k]) => k)
    expect(withMarkup).toEqual([])
    expect([...strings.keys()].filter((s) => markup.test(s))).toEqual([])
  })

  it('keeps the same placeholders in every translation', () => {
    const diverging = Object.entries(fr)
      .filter(([k, v]) => placeholders(k) !== placeholders(v))
      .map(([k]) => k)
    expect(diverging).toEqual([])
  })
})
