// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://duplaweb.com.ar',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/gracias') }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Nada se incrusta en el HTML: scripts, fuentes e imágenes salen como
    // archivos propios. Así la CSP puede prohibir el código en línea.
    build: { assetsInlineLimit: 0 },
  },
});
