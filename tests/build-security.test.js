// @vitest-environment node
// The compiled interface of the plugin under a strict Content Security Policy (script-src 'self', no
// 'unsafe-inline' nor 'unsafe-eval'): no code built from text, no script injected as text, no copy of the engine
// (loaded by URL from the plugin), no console.log/debug/info, no source map, no demonstration switch. Checked on
// the committed build (providencePlugin/labelStudio/ui/dist, which the CI compares with a new build) and on a
// build of the current sources made here in a temporary folder, so that a change of the sources that brings
// one of them back fails npm run check at once. Also: no inner HTML in the sources, integrity of the vendored QR
// code generator served by the plugin.
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'

const ROOT = path.resolve(__dirname, '..')
const PLUGIN = path.join(ROOT, 'providencePlugin/labelStudio')
const readScripts = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => ({ name: f, code: fs.readFileSync(path.join(dir, f), 'utf8') }))

const builds = { committed: { dir: path.join(PLUGIN, 'ui/dist/assets') }, sources: { dir: null } }
let tmp

beforeAll(async () => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'labelstudio-build-'))
  const { build } = await import('vite')
  await build({ configFile: path.join(ROOT, 'vite.config.js'), mode: 'production', logLevel: 'silent', build: { outDir: tmp, emptyOutDir: true } })
  builds.sources.dir = path.join(tmp, 'assets')
}, 120000)

afterAll(() => {
  if (tmp) fs.rmSync(tmp, { recursive: true, force: true })
})

for (const [which, b] of Object.entries(builds)) {
  describe('plugin build (' + which + ')', () => {
    let scripts
    let files
    const found = (pattern) => scripts.filter((s) => pattern.test(s.code)).map((s) => s.name + ': ' + s.code.match(pattern)[0])
    beforeAll(() => {
      files = fs.readdirSync(b.dir)
      scripts = readScripts(b.dir)
    })

    it('has scripts to check', () => {
      expect(scripts.length).toBeGreaterThan(3)
    })

    it('builds no code from text', () => {
      expect(found(/\beval\s*\(/)).toEqual([])
      expect(found(/\bnew\s+Function\s*\(/)).toEqual([])
      expect(found(/\bFunction\s*\(\s*["'`]/)).toEqual([])
      expect(found(/\bset(?:Timeout|Interval)\s*\(\s*["'`]/)).toEqual([])
    })

    it('writes no document as text', () => {
      expect(found(/\.write(?:ln)?\s*\(/)).toEqual([])
    })

    it('injects no script as text: every script element is given a source', () => {
      const injected = []
      for (const s of scripts) {
        for (const m of s.code.matchAll(/createElement\(\s*["']script["']\s*\)/g)) {
          // the statement that follows, up to the element being added to the document
          const after = s.code.slice(m.index, m.index + 400)
          const statement = after.slice(0, after.search(/appendChild|insertBefore|\.append\(|\.prepend\(/) + 1 || after.length)
          if (/\.(?:textContent|text|innerHTML|innerText)\s*=/.test(statement) || !/\.src\s*=/.test(statement)) injected.push(s.name + ': ' + statement)
        }
      }
      expect(injected).toEqual([])
    })

    it('writes no <style> element', () => {
      expect(found(/createElement\(\s*["']style["']\s*\)/)).toEqual([])
    })

    it('bundles no copy of the engine (loaded by URL from the plugin)', () => {
      expect(found(/Kazuhiko Arase/)).toEqual([])
      expect(found(/PrintDocument v1/)).toEqual([])
      expect(found(/@font-face\{font-family/)).toEqual([])
    })

    it('has no console.log, debug or info, no debugger statement and no source map', () => {
      expect(found(/\bconsole\.(?:log|debug|info)\b/)).toEqual([])
      expect(found(/\bdebugger\b/)).toEqual([])
      expect(found(/sourceMappingURL/)).toEqual([])
      expect(files.filter((f) => f.endsWith('.map'))).toEqual([])
    })

    it('keeps console.error, so that an error stays visible in the browser', () => {
      expect(found(/\bconsole\.error\(/).length).toBeGreaterThan(0)
    })

    it('has no switch of the demonstration (address parameters, administrator switch, demo data)', () => {
      expect(found(/["']appareil["']/)).toEqual([])
      expect(found(/\.get\(\s*["'](?:lang|from)["']\s*\)/)).toEqual([])
      expect(found(/labelstudio\.admin/)).toEqual([])
      expect(found(/ls-demo-context-v1/)).toEqual([])
    })
  })
}

describe('sources', () => {
  const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    return d.isDirectory() ? files(p) : /\.(js|vue)$/.test(d.name) ? [p] : []
  })
  it('put no HTML built from text into the page', () => {
    const sinks = /v-html|\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write|\beval\s*\(|new\s+Function\s*\(/
    // comments left out
    const code = (f) => fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*\/\/.*$/gm, '')
    const hits = files(path.join(ROOT, 'src')).filter((f) => sinks.test(code(f))).map((f) => path.relative(ROOT, f))
    expect(hits).toEqual([])
  })
})

describe('vendored QR code generator (print/vendor/qrcode.js)', () => {
  // qrcode-generator 2.0.4 (npm), file dist/qrcode.js, under a first line of comment added by the plugin
  const SHA256_FILE = 'c43be367934c2335052caec63c3dc19b95ae368c15624b818d15b0e02b4e9ee1'
  const SHA256_UPSTREAM = '79ec86f82856005b1c887905cfccfcfbec3821ca61c7fd5a952faa5f778f791c'
  const text = fs.readFileSync(path.join(PLUGIN, 'print/vendor/qrcode.js'))
  const sha256 = (data) => crypto.createHash('sha256').update(data).digest('hex')

  it('is the published file, unchanged', () => {
    expect(sha256(text)).toBe(SHA256_FILE)
    const firstLineEnd = text.indexOf(0x0a) + 1
    expect(text.subarray(0, firstLineEnd).toString()).toMatch(/^\/\/ qrcode-generator 2\.0\.4 /)
    expect(sha256(text.subarray(firstLineEnd))).toBe(SHA256_UPSTREAM)
  })
})
