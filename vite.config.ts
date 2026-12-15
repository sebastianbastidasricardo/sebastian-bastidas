import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  // La versión que dibuja el HTML al compilar no necesita copiar las imágenes
  build: { copyPublicDir: !isSsrBuild },
  // Solo en desarrollo: el agente únicamente acepta mensajes del sitio publicado
  server: {
    proxy: {
      '/forja': {
        target: 'https://forja-starter-e77e12.sebastianbastidasricardo.workers.dev',
        changeOrigin: true,
        headers: { origin: 'https://sebastianbastidas.pages.dev' },
        rewrite: (p) => p.replace(/^\/forja/, ''),
      },
    },
  },
}))
