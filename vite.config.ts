import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas para que funcione también en GitHub Pages,
  // que sirve el sitio bajo /nombre-del-repo/ y no en la raíz.
  base: './',
})
