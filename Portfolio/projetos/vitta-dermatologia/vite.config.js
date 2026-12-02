import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base relativo: o build funciona em qualquer subpasta (ex.: /cases/vitta-dermatologia/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
