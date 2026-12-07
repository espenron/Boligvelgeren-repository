import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' gjør at den bygde appen kan åpnes fra hvilken som helst mappe.
export default defineConfig({
  plugins: [react()],
  base: './',
})
