import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Dev server runs behind an HTTPS reverse proxy at /labelstudio-dev/.
// The static build overrides the base with `vite build --base /labelstudio/`.
export default defineConfig({
  base: '/labelstudio-dev/',
  plugins: [vue()],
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
    target: 'es2020',
    chunkSizeWarningLimit: 800,
  },
})
