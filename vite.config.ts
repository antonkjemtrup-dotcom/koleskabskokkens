import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relativ sti: virker på GitHub Pages uanset hvad repoet hedder.
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'KøleskabsKokkens',
        short_name: 'Køleskab',
        description: 'Find aftensmad ud fra det, du allerede har i køleskabet.',
        lang: 'da',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F9F9F7',
        theme_color: '#F9F9F7',
        categories: ['food', 'lifestyle'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        globIgnores: ['ocr/**'],
        importScripts: ['sw-notify.js'],
        runtimeCaching: [
          {
            // Tilbud skal være friske, men virke offline.
            urlPattern: ({ url }) => url.pathname.endsWith('/offers.json'),
            handler: 'NetworkFirst',
            options: { cacheName: 'tilbud', networkTimeoutSeconds: 4 },
          },
          {
            // 6 MB OCR hentes først, når nogen scanner en kvittering.
            urlPattern: ({ url }) => url.pathname.includes('/ocr/'),
            handler: 'CacheFirst',
            options: { cacheName: 'ocr', expiration: { maxEntries: 8 } },
          },
        ],
      },
    }),
  ],
});
