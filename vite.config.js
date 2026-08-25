import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base : '/guess-the-number/',
  server : {
    port : 3000
  }
})
