import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        portfolio: 'index.html',
        wifey: 'wifey/index.html',
        invitation: 'invitation/index.html',
        upsi: 'upsi/index.html',
      },
    },
  },
})