import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { demoPreloadCompat } from './build/demo-preload-compat.mjs';

// 部署域名与路径仍用于资源和站内导航。镜像以 PUBLIC_CANONICAL_SITE_URL 指定首选域名。
const site = process.env.PUBLIC_SITE_URL || 'https://interface-atlas.dev';

// 部署子路径：GitHub Pages 项目站点用 /interface-atlas，根部署用 /
const rawBase = process.env.PUBLIC_BASE_PATH || '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;
const publishSitemap = !process.env.PUBLIC_CANONICAL_SITE_URL && process.env.PUBLIC_PREVIEW !== 'true';

export default defineConfig({
  site,
  base,
  integrations: [react(), ...(publishSitemap ? [sitemap({
    filter: (page) => !/\/(?:viewport|style-scenes|style-covers)(?:\/|$)/.test(new URL(page).pathname),
  })] : [])],
  vite: {
    plugins: [tailwindcss(), demoPreloadCompat()],
  },
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      prefixDefaultLocale: false,
      fallbackType: 'rewrite',
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
