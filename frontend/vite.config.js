import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Public base path the app is served from.
// - Production build (GitHub Pages): "/seo-analyzer/" so assets resolve under
//   https://<user>.github.io/seo-analyzer/.
// - Local dev (`vite`): "/" so http://localhost:5173/ and deep routes like
//   /report/<id> work without the subdirectory prefix.
// Override either via VITE_BASE_PATH (the CI workflow sets it explicitly).
export default defineConfig(({ command }) => {
  const base = process.env.VITE_BASE_PATH || (command === 'build' ? '/seo-analyzer/' : '/');

  return {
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
  };
});
