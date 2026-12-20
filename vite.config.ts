import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const iconModules = /lucide-react\/dist\/esm\/icons\//;

export default defineConfig({
  base: process.env.BASE_PATH || '/QRScout/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          // Keep the full configurable icon set available offline without
          // making Workbox fetch a separate file for every Lucide icon.
          groups: [
            {
              name: 'ui-icons',
              test: iconModules,
              tags: ['$initial'],
              priority: 1,
              includeDependenciesRecursively: false,
            },
            {
              name: 'icons',
              test: iconModules,
              includeDependenciesRecursively: false,
              maxSize: 150_000,
            },
            { name: 'react', test: /node_modules\/(react|react-dom)\// },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff,woff2,ttf}'],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  assetsInclude: ['assets/**/*'],
});
