// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

const SITE = (process.env.PUBLIC_SITE_URL || 'https://kismetbetonboringen.nl').replace(/\/$/, '');

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel({ maxDuration: 15 }),
  integrations: [
    sitemap({
      filter: (page) => !/\/(bedankt|404)\/?$/.test(page),
      changefreq: 'monthly',
      i18n: undefined,
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.priority = path === '/' ? 1.0 : path.startsWith('/diensten/') ? 0.9 : 0.6;
        return item;
      },
    }),
  ],
  build: { inlineStylesheets: 'auto', format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: false },
  compressHTML: true,
  devToolbar: { enabled: false },
});
