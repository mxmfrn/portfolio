import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'
// Type-only import: loads vite-ssg's `ssgOptions` typing for this config.
import type {} from 'vite-ssg'
import { work } from './src/content/work.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Prerendering with vite-ssg (`pnpm build`). Every route becomes a static
  // HTML file in dist/, e.g. dist/work/this-portfolio.html.
  ssgOptions: {
    // Dynamic routes can't be guessed, so expand them here:
    // /work/:slug → one page per entry in src/content/work.ts,
    // and the catch-all route → 404.html, which Vercel serves for unknown URLs.
    includedRoutes(paths) {
      return paths.flatMap((path) => {
        if (path === '/work/:slug') return work.map((entry) => `/work/${entry.slug}`)
        if (path.startsWith('/:pathMatch')) return ['/404']
        return [path]
      })
    },
  },
})
