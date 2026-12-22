import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the built site runs from any sub-directory (preview/versions path).
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // Split heavy vendors so no single chunk dominates the initial bundle
        // and the build emits clean output.
        manualChunks: isSsrBuild ? undefined : {
          three: ['three'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
}));
