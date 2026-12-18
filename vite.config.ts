import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/HBD/',
  // Bundle the artwork the card imports, leaving source media out of the site.
  publicDir: false,
  plugins: [react()],
})
