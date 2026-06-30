import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@griffel/core': fileURLToPath(
        new URL('./node_modules/@griffel/core/lib/index.cjs', import.meta.url),
      ),
      '@griffel/react': fileURLToPath(
        new URL('./node_modules/@griffel/react/lib/index.cjs', import.meta.url),
      ),
    },
  },
})
