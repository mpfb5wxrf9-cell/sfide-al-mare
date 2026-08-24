import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves the site from /<repo-name>/, so only scope the base
  // path during production builds — local dev keeps using "/".
  base: command === 'build' ? '/sfide-al-mare/' : '/',
}))
