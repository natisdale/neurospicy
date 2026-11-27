import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * GitHub Pages only serves real files, so a direct visit or refresh on a route like
 * /neurospicy/adhd/impulsivity would hit GitHub's 404. Shipping a copy of index.html
 * as 404.html makes GitHub serve the app instead, and React Router renders the page.
 */
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Served from https://<username>.github.io/neurospicy/
  base: '/neurospicy/',
  plugins: [react(), spaFallback()],
})
