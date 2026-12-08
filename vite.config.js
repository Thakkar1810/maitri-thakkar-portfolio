import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative asset paths ('./') so builds work cleanly on Netlify, Vercel, and GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
