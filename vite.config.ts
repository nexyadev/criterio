import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    // Informe /nome-do-repositorio/ em VITE_BASE_PATH para o GitHub Pages.
    // A Action de deploy também define esse valor automaticamente.
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
  }
})

