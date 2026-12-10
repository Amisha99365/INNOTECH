import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules[\\/]three[\\/]/.test(id)) return 'three';
          if (/node_modules[\\/]@react-three[\\/]fiber[\\/]/.test(id)) return 'fiber';
          if (/node_modules[\\/](react|react-dom)[\\/]/.test(id)) return 'react';
          if (/node_modules[\\/]framer-motion[\\/]/.test(id)) return 'motion';
        },
      },
    },
  },
});
