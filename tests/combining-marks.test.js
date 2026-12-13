// Accents removed through Unicode decomposition (NFD): the combining marks U+0300–U+036F are written as escapes
// in the regular expressions, never as literal characters, which editors and reviews do not show.
import { describe, it, expect, vi, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { state } from '../src/editor/state.js'
import { exportTemplate } from '../src/editor/document.js'
import { norm } from '../src/lib/text.js'

const SRC = path.resolve(__dirname, '../src')
const COMBINING = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']')
// "é" written as "e" followed by the combining acute accent (U+0301), as some systems give file names
const decomposedE = 'e' + String.fromCharCode(0x301)

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) return files(p)
    return /\.(js|vue)$/.test(d.name) ? [p] : []
  })
}

afterEach(() => vi.restoreAllMocks())

describe('combining marks', () => {
  it('appear in no source file as literal characters', () => {
    const found = files(SRC).filter((f) => COMBINING.test(fs.readFileSync(f, 'utf8')))
    expect(found.map((f) => path.relative(SRC, f))).toEqual([])
  })

  it('are removed from the name of an exported file', () => {
    if (!URL.createObjectURL) URL.createObjectURL = () => 'blob:test'
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:test')
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    let download = null
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () { download = this.download })
    state.template.name = 'Étiquette d' + decomposedE + 'jà vue'
    exportTemplate()
    expect(download).toMatch(/etiquette-deja-vue\.json$/)
  })

  it('are removed by the search comparison, precomposed or not', () => {
    expect(norm('D' + decomposedE + 'p' + String.fromCharCode(0xf4) + 't')).toBe('depot')
  })
})
