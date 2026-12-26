import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Shared by the client and SSR builds so the first render matches.
  define: { __BUILD_YEAR__: new Date().getFullYear() },
});
