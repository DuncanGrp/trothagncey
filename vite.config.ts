import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base so the production build works from any subpath,
  // e.g. GitHub Pages project sites at /<repo>/.
  base: './',
  plugins: [react(), tailwindcss()],
})
