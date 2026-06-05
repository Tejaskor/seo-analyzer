import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Public base path the app is served from.
// On GitHub Pages the site lives at https://<user>.github.io/seo-analyzer/,
// so assets must be requested from "/seo-analyzer/". Overridable via
// VITE_BASE_PATH for other hosts (e.g. "/" for a root domain).
const base = process.env.VITE_BASE_PATH || '/seo-analyzer/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
