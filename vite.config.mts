import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, isPreview }) => ({
  // Built for the GitHub Pages project site at /acme/; dev stays at the root.
  base: command === 'build' || isPreview ? '/acme/' : '/',
  plugins: [react(), tailwindcss()],
}))
