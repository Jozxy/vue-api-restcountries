import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 🔧 Reemplaza con tu usuario de GitHub
const REPO_NAME = 'vue-api-restcountries'

export default defineConfig({
  plugins: [vue()],
  base: `/${REPO_NAME}/`,  // ⚠️ Importante para GitHub Pages
})