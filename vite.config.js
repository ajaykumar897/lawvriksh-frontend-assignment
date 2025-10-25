import { defineConfig } from 'vite'

// Simple Vite config without ESM-only plugins to remain Node16-friendly.
export default defineConfig({
  root: '.',
  server: { port: 5173 }
})
