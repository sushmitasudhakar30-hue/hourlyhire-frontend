import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The hero uses a CSS marquee rather than a WebGL scene.
    chunkSizeWarningLimit: 700,
  },
})
