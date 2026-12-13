// Unit tests (Vitest). Separate from vite.config.js, whose plugins only concern the build and the dev server.
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.test.js'],
  },
})
