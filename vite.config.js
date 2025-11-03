// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Configuración necesaria para GitHub Pages
  base: '/Pokedex-demo/', 
  plugins: [
    react(),
    // Aquí solo el plugin de React.
    // El plugin de Tailwind ya no se usa aquí.
  ],
})