import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

/** Base do GitHub Pages (project site): https://<user>.github.io/Kindle-Filosofico/ */
const BASE = '/Kindle-Filosofico/'

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'KindleFilosofico',
        short_name: 'KindleFilosofico',
        description: 'Trilha guiada de estudo de filosofia',
        theme_color: '#1a1612',
        background_color: '#1a1612',
        display: 'standalone',
        orientation: 'portrait',
        start_url: BASE,
        scope: BASE,
        lang: 'pt-BR',
        icons: [
          {
            src: 'pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        // Não precachear m4a: áudio entra no aparelho só ao ouvir (Cache API).
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        navigateFallback: `${BASE}index.html`,
        runtimeCaching: [
          {
            // String/regex literais — variáveis do vite.config não existem no SW.
            urlPattern: /\/Kindle-Filosofico\/audio\/.*\.m4a$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'estudo-audio-runtime',
              expiration: {
                maxEntries: 40,
                maxAgeSeconds: 60 * 60 * 24 * 90,
              },
            },
          },
        ],
      },
    }),
  ],
})
