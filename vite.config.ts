import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = import.meta.dirname

const repoBase = '/grok-bot-test/'
const isPages = process.env.GITHUB_PAGES === 'true'

function spaFallback() {
  return {
    name: 'spa-fallback-404',
    closeBundle() {
      const index = resolve('dist/index.html')
      const fallback = resolve('dist/404.html')
      if (existsSync(index)) copyFileSync(index, fallback)
    },
  }
}

export default defineConfig({
  base: isPages ? repoBase : '/',
  plugins: [react(), spaFallback()],
  resolve: {
    alias: {
      '@': resolve(root, 'src'),
      '@data': resolve(root, 'data'),
    },
  },
  build: {
    // Three.js lives in the lazy landing chunk; the warning is expected.
    chunkSizeWarningLimit: 1000,
  },
})
