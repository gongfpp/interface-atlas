import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { demoPreloadCompat } from './build/demo-preload-compat.mjs';
import { createSitemapSerializer } from './build/sitemap-lastmod.mjs';

// 部署域名与路径仍用于资源和站内导航。镜像以 PUBLIC_CANONICAL_SITE_URL 指定首选域名。
const site = process.env.PUBLIC_SITE_URL || 'https://interface-atlas.dev';

// 部署子路径：GitHub Pages 项目站点用 /interface-atlas，根部署用 /
const rawBase = process.env.PUBLIC_BASE_PATH || '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;
const publishSitemap = !process.env.PUBLIC_CANONICAL_SITE_URL && process.env.PUBLIC_PREVIEW !== 'true';

const serializeContent = createSitemapSerializer(base);

export default defineConfig({
  site,
  base,
  integrations: [
    react(),
    {
      name: 'atlas-search-intent',
      hooks: {
        'astro:config:setup': ({ addClientDirective }) => {
          addClientDirective({ name: 'search', entrypoint: './src/islands/search-intent.ts' });
        },
      },
    },
    ...(publishSitemap ? [sitemap({
      filter: (page) => !/^\/(?:en\/)?(?:viewport|style-scenes|style-covers|404|search|saved|board)(?:\/|$)/.test(new URL(page).pathname),
      // 仅标记本轮实质改写的正文，不用每次构建时间覆盖整站。
      serialize(item) {
        const route = new URL(item.url).pathname.replace(/^\/en\//, '/');
        if (/^\/(?:compare\/[^/]+|styles\/(?:pixel-art|neobrutalism|liquid-glass|glassmorphism|minimalism)|patterns\/paywall|components\/(?:dropdown|tooltip)|about|privacy|gallery)\/$/.test(route)) {
          item.lastmod = '2026-12-12';
        }
        return serializeContent(item);
      },
    })] : []),
  ],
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
