import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolveSiteUrl } from './scripts/site-url.mjs';

export default defineConfig({
  plugins: [react()],
  define: { __SITE_URL__: JSON.stringify(resolveSiteUrl()) },
});
