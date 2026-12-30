import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
          if (id.includes('/src/data/learning/projects')) {
            return 'projects-map'
          }
          if (id.includes('/src/data/nivel0') || id.includes('/src/data/learning/nivel0')) {
            return 'learning-n0'
          }
          if (id.includes('/src/data/nivel1')) {
            return 'learning-n1'
          }
        },
      },
    },
  },
})
