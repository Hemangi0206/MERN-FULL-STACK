import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
const fakeStoreProxy = {
  '/api/fakestore': {
    target: 'https://fakestoreapi.com',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/fakestore/, ''),
  },
}

export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    proxy: fakeStoreProxy,
  },
  preview: {
    proxy: fakeStoreProxy,
  },
})
