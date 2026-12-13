import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'

// Fonts of the rendering engine (providencePlugin/labelStudio/fonts/ttf). In the plugin, LsAssets serves
// them (LABELSTUDIO_BOOT.fontsBase); the development server and the static demo
// (vite build --mode demo --base /labelstudio/) serve them under <base>fonts/ttf/.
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

// Plugin build: the demonstration modules of src/data/ are replaced by their <name>.greffon.js counterpart, which
// has the same exports and no data (context.js: simulated selections; demo.js: fictitious catalogue, vocabulary,
// simulated installation and configuration; examples.js: example templates of the library; printSources.js: text
// of the rendering engine, injected as inline scripts and styles, which the plugin loads by URL instead). The
// fictitious catalogue (data/catalog.js) is only imported by them. Nothing from public/ is copied.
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

// File names of the build: LsAssetsController serves only names made of letters, digits, '.', '_' and '-' that
// start with a letter or a digit. Rollup may name a shared chunk after a virtual module ("_plugin-vue_export-helper"):
// the name is cleaned up so that every file of the build is served.
export function servedName(name) {
  const clean = String(name || '').replace(/[^A-Za-z0-9._-]/g, '_').replace(/^[^A-Za-z0-9]+/, '')
  return clean || 'chunk'
}
function assetFileName(info) {
  const base = path.basename(info.names?.[0] ?? info.name ?? 'asset')
  const ext = path.extname(base)
  return `assets/${servedName(base.slice(0, base.length - ext.length))}-[hash][extname]`
}

// Development behind an HTTPS proxy under /labelstudio-dev/.
// Plugin build (vite build): relative base, manifest .vite/manifest.json read by
// LsHost, all files flat in assets/ (served by LsAssets/Get/assets, including the interface
// font, as .ttf). The output goes to providencePlugin/labelStudio/ui/dist, which is
// tracked by git: the plugin is installed by simply copying the repository, without a build.
// Static demo: vite build --mode demo --base /labelstudio/ (into dist/, not tracked).
export default defineConfig(({ command, mode }) => ({
  base: command === 'serve' ? '/labelstudio-dev/' : './',
  publicDir: command === 'build' && mode !== 'demo' ? false : 'public',
  plugins: [pluginBuildOnly(command, mode), vue(), engineFonts(mode)],
  // Plugin build: no console.log, console.debug or console.info (marked as pure, removed by the minifier) and no
  // debugger statement. console.error and console.warn are kept: an error stays visible in the browser console
  // (errors.js reports it to the plugin log too, and prevents the default report of unhandled rejections).
  esbuild: command === 'build' && mode !== 'demo' ? { pure: ['console.log', 'console.debug', 'console.info'], drop: ['debugger'] } : {},
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    allowedHosts: [],
    // HMR goes through the same proxy. Vite joins `hmr.path` to `base` on both
    // client and server, so no `path` is set: the websocket endpoint is the base
    // itself (wss://<host>:443/labelstudio-dev/, sub-protocol "vite-hmr").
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
    // no source map: the sources are not published with the plugin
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
