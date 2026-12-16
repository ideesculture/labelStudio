import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'

// Fonts of the engine: served by LsAssets in the plugin, under <base>fonts/ttf/ by the development server and the demo
const FONTS_DIR = path.resolve(__dirname, 'providencePlugin/labelStudio/fonts/ttf')
function engineFonts(mode) {
  let base = '/'
  return {
    name: 'labelstudio-engine-fonts',
    configResolved(c) { base = c.base },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const prefix = base + 'fonts/ttf/'
        const url = (req.url || '').split('?')[0]
        if (!url.startsWith(prefix)) return next()
        const name = decodeURIComponent(url.slice(prefix.length))
        if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.ttf$/.test(name)) return next()
        const file = path.join(FONTS_DIR, name)
        if (!fs.existsSync(file)) return next()
        res.setHeader('Content-Type', 'font/ttf')
        fs.createReadStream(file).pipe(res)
      })
    },
    generateBundle() {
      if (mode !== 'demo') return
      for (const name of fs.readdirSync(FONTS_DIR)) {
        if (name.endsWith('.ttf')) this.emitFile({ type: 'asset', fileName: 'fonts/ttf/' + name, source: fs.readFileSync(path.join(FONTS_DIR, name)) })
      }
    },
  }
}

// Plugin build: these modules of src/data/ are replaced by their <name>.greffon.js counterpart (same exports, no data).
// They alone import the fictitious catalogue. Nothing from public/ is copied
const DEMO_MODULES = ['context', 'demo', 'examples', 'printSources']
function pluginBuildOnly(command, mode) {
  const dataDir = path.resolve(__dirname, 'src/data')
  return {
    name: 'labelstudio-greffon-sans-demo',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (command !== 'build' || mode === 'demo') return null
      const m = /(?:^|\/)(\w+)(?:\.js)?$/.exec(source)
      if (!m || !DEMO_MODULES.includes(m[1])) return null
      const r = await this.resolve(source, importer, { skipSelf: true })
      return r && r.id === path.join(dataDir, m[1] + '.js') ? path.join(dataDir, m[1] + '.greffon.js') : null
    },
  }
}

// LsAssetsController serves only names of letters, digits, '.', '_', '-' that start with a letter or a digit, unlike
// some names of Rollup ("_plugin-vue_export-helper")
export function servedName(name) {
  const clean = String(name || '').replace(/[^A-Za-z0-9._-]/g, '_').replace(/^[^A-Za-z0-9]+/, '')
  return clean || 'chunk'
}
function assetFileName(info) {
  const base = path.basename(info.names?.[0] ?? info.name ?? 'asset')
  const ext = path.extname(base)
  return `assets/${servedName(base.slice(0, base.length - ext.length))}-[hash][extname]`
}

// Development: behind an HTTPS proxy, under /labelstudio-dev/.
// Plugin: vite build, into ui/dist, tracked by git so that the plugin is installed by a plain copy.
// Demo: vite build --mode demo --base /labelstudio/, into dist/
export default defineConfig(({ command, mode }) => ({
  base: command === 'serve' ? '/labelstudio-dev/' : './',
  publicDir: command === 'build' && mode !== 'demo' ? false : 'public',
  plugins: [pluginBuildOnly(command, mode), vue(), engineFonts(mode)],
  // console.error and console.warn are kept: errors must stay visible in the console
  esbuild: command === 'build' && mode !== 'demo' ? { pure: ['console.log', 'console.debug', 'console.info'], drop: ['debugger'] } : {},
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    allowedHosts: [],
    // HMR uses the same proxy. Vite joins hmr.path to base on both sides: setting a path would double it
    hmr: {
      protocol: 'wss',
      clientPort: 443,
    },
  },
  build: {
    outDir: mode === 'demo' ? 'dist' : 'providencePlugin/labelStudio/ui/dist',
    emptyOutDir: true,
    target: 'es2020',
    manifest: mode !== 'demo',
    // the sources are not published with the plugin
    sourcemap: false,
    assetsDir: 'assets',
    assetsInlineLimit: (file) => (file.endsWith('.ttf') ? false : undefined),
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        entryFileNames: (chunk) => `assets/${servedName(chunk.name)}-[hash].js`,
        chunkFileNames: (chunk) => `assets/${servedName(chunk.name)}-[hash].js`,
        assetFileNames: assetFileName,
      },
    },
  },
}))
