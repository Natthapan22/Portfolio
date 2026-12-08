import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset URLs relative, so the same build works on
// https://<user>.github.io/<repo>/ and on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    // The 3D scene (three + r3f + drei) is a lazy chunk of ~920 kB raw / ~245 kB gzip, loaded after first paint.
    chunkSizeWarningLimit: 1000,
  },
})
