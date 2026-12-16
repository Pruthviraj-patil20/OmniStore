import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Preserve '/OmniStore/' for GitHub Pages while supporting '/' on Netlify, Vercel, or custom VITE_BASE_PATH.
const base =
  process.env.VITE_BASE_PATH ||
  (process.env.NETLIFY || process.env.VERCEL ? '/' : '/OmniStore/');

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
});
