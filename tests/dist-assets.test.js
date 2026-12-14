// The compiled interface (providencePlugin/labelStudio/ui/dist) is served by LsAssetsController, which only
// serves the names and extensions it allows: every file of the build, the screens loaded on demand included,
// must follow its rule (read here from the controller itself). The host page (LsHostController) reads the
// entry from .vite/manifest.json.
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { servedName } from '../vite.config.js'

const PLUGIN = path.resolve(__dirname, '../providencePlugin/labelStudio')
const DIST = path.join(PLUGIN, 'ui/dist')
const controller = fs.readFileSync(path.join(PLUGIN, 'controllers/LsAssetsController.php'), 'utf8')
// Name rule: preg_match('/^…$/', $found[1]); extensions of the assets directory
const NAME = new RegExp(/preg_match\('\/(\^[^']*\$)\/', \$found\[1\]\)/.exec(controller)[1])
const EXT = [.../'assets' => \['path' => 'ui\/dist\/assets', 'ext' => \[([^\]]*)\]/.exec(controller)[1].matchAll(/'(\w+)'/g)].map((m) => m[1])

describe('compiled interface', () => {
  it('reads the rule of the controller', () => {
    expect(NAME.test('index-BSLb4Gzq.js')).toBe(true)
    expect(NAME.test('_helper-BSLb4Gzq.js')).toBe(false)
    expect(EXT).toContain('js')
    // source maps are never served (security plan 1.4)
    expect(EXT).not.toContain('map')
  })

  it('gives the files of the build names that LsAssets serves', () => {
    expect(servedName('_plugin-vue_export-helper')).toBe('plugin-vue_export-helper')
    expect(servedName('\0virtual:thing')).toBe('virtual_thing')
    expect(servedName('__')).toBe('chunk')
    expect(servedName('EditorScreen')).toBe('EditorScreen')
    for (const n of ['_plugin-vue_export-helper', '\0virtual:thing', 'é-accent', '']) expect(servedName(n) + '-AbC_12-x.js').toMatch(NAME)
  })

  it('has only files that LsAssets serves', () => {
    const files = fs.readdirSync(path.join(DIST, 'assets'))
    expect(files.length).toBeGreaterThan(0)
    for (const f of files) {
      expect(f).toMatch(NAME)
      expect(EXT).toContain(path.extname(f).slice(1))
    }
  })

  it('lists in its manifest one entry and files that exist in assets/', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(DIST, '.vite/manifest.json'), 'utf8'))
    const items = Object.values(manifest)
    expect(items.filter((i) => i.isEntry)).toHaveLength(1)
    for (const i of items) {
      for (const f of [i.file, ...(i.css || []), ...(i.assets || [])]) {
        expect(path.dirname(f)).toBe('assets')
        expect(fs.existsSync(path.join(DIST, f))).toBe(true)
      }
    }
  })
})
