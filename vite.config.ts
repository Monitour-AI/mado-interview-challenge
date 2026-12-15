/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// React Native code runs in the browser through react-native-web.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { 'react-native': 'react-native-web' },
    extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.js'],
  },
  test: {
    environment: 'jsdom',
    include: ['src/__tests__/**/*.test.tsx'],
  },
});
