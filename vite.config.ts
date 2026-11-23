import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages: сайт живёт в подпапке репозитория, поэтому пути относительные
  base: './',
  plugins: [vue(), tailwindcss()],
  server: {
    open: true // Автоматически откроет проект в браузере по умолчанию
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
