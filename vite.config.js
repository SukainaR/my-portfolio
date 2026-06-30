import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/my-portfolio/', 
})

// https://vite.dev/config/
// Keep a single default export. Additional config can be added above if needed.
