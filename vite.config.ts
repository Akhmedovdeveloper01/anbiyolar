import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Nisbiy base — sayt istalgan papka yoki statik hostingda ishlaydi.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { fs: { allow: ['.'] } },
});
