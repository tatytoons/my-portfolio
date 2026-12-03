import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work from any folder: a plain static host,
// a GitHub Pages project URL (user.github.io/repo/), or a custom domain
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        portfolio: 'portfolio.html',
        resume: 'resume.html',
        research: 'research.html',
        costaRica: 'costa-rica.html',
      },
    },
  },
})
