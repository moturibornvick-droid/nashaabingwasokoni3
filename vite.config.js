import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // This proxies /api calls to Safaricom during local dev
  server: {
    proxy: {
      '/safaricom': {
        target: 'https://sandbox.safaricom.co.ke',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/safaricom/, ''),
        secure: false,
      }
    }
  }
})
