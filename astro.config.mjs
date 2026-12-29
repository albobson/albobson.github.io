// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow
// (.github/workflows/deploy.yml). Locally the site runs at the root.
export default defineConfig({
  site: process.env.SITE_URL || 'https://albobson.github.io',
  base: process.env.BASE_PATH || undefined,
  integrations: [sitemap()],
});
