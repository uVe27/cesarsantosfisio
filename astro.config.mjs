import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const excludedSitemapPaths = new Set([
  '/a-propos',
  '/about-me',
  '/coping-guide',
  '/demystifier-la-douleur',
  '/demystifying-pain',
  '/guide-adaptation',
  '/404'
]);

// https://astro.build/config
export default defineConfig({
  site: 'https://cesarsantos.me',
  base: '/',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/+$/, '') || '/';
        return !excludedSitemapPaths.has(pathname);
      }
    })
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'fr'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
