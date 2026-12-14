import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  base: './',
  plugins: [ViteImageOptimizer()],
  build: { assetsInlineLimit: 0 },
})
