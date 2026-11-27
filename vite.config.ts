import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seoPlugin } from './scripts/vite-plugin-seo'

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  server: {
    watch: {
      // Windows fs.watch throws EBUSY and crashes the dev server when a file is
      // briefly locked (image editors, downloads, cloud sync). Polling avoids it.
      usePolling: true,
      interval: 300,
    },
  },
})
