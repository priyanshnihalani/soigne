import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' ensures assets resolve cleanly on both <org>.github.io/ and <user>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
})
