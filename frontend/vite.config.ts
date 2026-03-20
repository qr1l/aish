import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    watch: {
      usePolling: true,       // включает polling
      interval: 1000,         // опрос каждую секунду (можно уменьшить до 500)
    },
    proxy: {
      '/api': {
        target: 'http://api:5000',
        changeOrigin: true,
      }
    }
  }
})