import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' gjør at appen fungerer både lokalt og på GitHub Pages
// (der ligger den under /Boligvelgeren-repository/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
