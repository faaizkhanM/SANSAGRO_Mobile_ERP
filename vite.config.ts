import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ['@babel/plugin-transform-typescript', { isTSX: true, allExtensions: true }],
          ['@babel/plugin-proposal-decorators', { version: 'legacy' }],
          ['@babel/plugin-transform-class-properties', { loose: true }]
        ]
      }
    })
  ],
  resolve: {
    alias: {
      // Need to resolve react-native to react-native-web if some packages internally use it, but we are removing all direct react-native references.
      // 'react-native': 'react-native-web',
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      // Node.js global to browser globalThis
      define: {
        global: 'globalThis',
      },
    },
  },
});
