import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: './react-features/main.jsx',
      output: {
        entryFileNames: 'react-app.js',
        format: 'iife',
        name: 'ReactApp'
      }
    }
  },
  server: {
    port: 3000,
    open: true,
    fs: {
      allow: ['..']
    }
  },
  resolve: {
    alias: {
      '/react-features': path.resolve(__dirname, 'react-features')
    }
  },
  // 開発環境でlegacy/index.htmlをルートとして使用
  root: 'legacy'
});
