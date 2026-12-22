import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://example.com');

export default defineConfig({
  site,
  devToolbar: { enabled: false },
  output: 'static',
  compressHTML: true,
  trailingSlash: 'never',
  markdown: {
    syntaxHighlight: false,
  },
  integrations: new URL(site).hostname === 'example.com' ? [] : [sitemap({
    namespaces: {
      news: false,
      video: false,
      xhtml: false,
    },
  })],
  security: {
    csp: true,
  },
  build: {
    format: 'directory',
  },
});
