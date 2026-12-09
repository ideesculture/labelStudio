import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'

// Polices du moteur de rendu (providencePlugin/labelStudio/fonts/ttf). Dans le plugin, LsAssets les sert
// (LABELSTUDIO_BOOT.fontsBase) ; le serveur de développement et la démonstration statique
// (vite build --mode demo --base /labelstudio/) les servent sous <base>fonts/ttf/.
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

// Construction pour le plugin : les données de démonstration de data/context.js sont remplacées
// par un module vide (data/context.greffon.js) ; rien de public/ n'est copié.
function pluginBuildOnly(command, mode) {
  const stub = path.resolve(__dirname, 'src/data/context.greffon.js')
  return {
    name: 'labelstudio-greffon-sans-demo',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (command !== 'build' || mode === 'demo' || !/\/data\/context\.js$/.test(source)) return null
      const r = await this.resolve(source, importer, { skipSelf: true })
      return r && r.id === path.resolve(__dirname, 'src/data/context.js') ? stub : null
    },
  }
}

// Développement derrière un relais HTTPS sous /labelstudio-dev/.
// Construction pour le plugin (vite build) : base relative, manifeste .vite/manifest.json lu par
// LsHost, tous les fichiers à plat dans assets/ (servis par LsAssets/Get/assets, police de
// l'interface comprise, en .ttf). Le résultat va dans providencePlugin/labelStudio/ui/dist, qui est
// suivi par git : le plugin s'installe par simple copie du dépôt, sans construction.
// Démonstration statique : vite build --mode demo --base /labelstudio/ (dans dist/, non suivi).
export default defineConfig(({ command, mode }) => ({
  base: command === 'serve' ? '/labelstudio-dev/' : './',
  publicDir: command === 'build' && mode !== 'demo' ? false : 'public',
  plugins: [pluginBuildOnly(command, mode), vue(), engineFonts(mode)],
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
    assetsDir: 'assets',
    assetsInlineLimit: (file) => (file.endsWith('.ttf') ? false : undefined),
    chunkSizeWarningLimit: 800,
  },
}))
