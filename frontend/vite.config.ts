import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const resolveSrc = (folder: string) => path.resolve(import.meta.dirname, 'src', folder);
const API_TARGET = process.env.API_TARGET ?? 'http://localhost:3000';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': resolveSrc('app'),
      '@shared': resolveSrc('shared'),
      '@features': resolveSrc('features'),
      '@pages': resolveSrc('pages'),
      '@styles': resolveSrc('styles'),
    },
  },
  server: {
    port: 5173,
    proxy: { '/api': API_TARGET, '/uploads': API_TARGET },
  },
  test: { environment: 'jsdom' },
});
