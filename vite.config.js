import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13'],
    cssTarget: ['chrome87', 'safari13', 'firefox78', 'edge88'],
  },
  server: {
    host: '0.0.0.0',
    port: 2526,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 2526,
    strictPort: true,
    allowedHosts: true,
  },
});
