import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [react()],
  // "artifact" builds one self-contained file for previews.
  build: { assetsInlineLimit: mode === 'artifact' ? 1e8 : 4096 },
}));
