// postcss.config.js
export default {
  plugins: {
    // ❌ ANTES: tailwindcss: {},
    // ✅ AHORA: Usa el nuevo paquete instalado
    '@tailwindcss/postcss': {}, 
    autoprefixer: {},
  },
}