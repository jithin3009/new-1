import { defineConfig } from 'vite';

export default defineConfig({
  base: '/admin/',
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  }
});