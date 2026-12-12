import { localePath, stripBase, type Locale } from '@/lib/i18n';

const SCHEMA_CONTEXT = 'https://schema.org';

export function normalizeSeoPath(path: string): string {
  return path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
}

export function buildWebsiteJsonLd(origin: string, locale: Locale) {
  const homeUrl = new URL(normalizeSeoPath(stripBase(localePath('/', locale))), origin).href;
  const searchUrl = new URL(normalizeSeoPath(stripBase(localePath('/search', locale))), origin).href;
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'WebSite',
    name: locale === 'zh' ? '界面图谱 Interface Atlas' : 'Interface Atlas',
    alternateName: locale === 'zh' ? 'Interface Atlas' : '界面图谱',
    url: homeUrl,
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${searchUrl}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildArticleJsonLd(opts: {
  origin: string;
  locale: Locale;
  path: string;
  categoryPath: string;
  categoryLabel: string;
  headline: string;
  name: string;
  description: string;
  about: string;
}) {
  const siteName = opts.locale === 'zh' ? '界面图谱' : 'Interface Atlas';
  const homeUrl = new URL(normalizeSeoPath(stripBase(localePath('/', opts.locale))), opts.origin).href;
  const categoryUrl = new URL(normalizeSeoPath(stripBase(localePath(opts.categoryPath, opts.locale))), opts.origin).href;
  const pageUrl = new URL(normalizeSeoPath(stripBase(localePath(opts.path, opts.locale))), opts.origin).href;

  return [
    {
      '@context': SCHEMA_CONTEXT,
      '@type': 'TechArticle',
      headline: opts.headline,
      description: opts.description,
      inLanguage: opts.locale === 'zh' ? 'zh-CN' : 'en',
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      about: opts.about,
      publisher: {
        '@type': 'Organization',
        name: 'Interface Atlas',
        url: homeUrl,
      },
    },
    {
      '@context': SCHEMA_CONTEXT,
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: siteName, item: homeUrl },
        { '@type': 'ListItem', position: 2, name: opts.categoryLabel, item: categoryUrl },
        { '@type': 'ListItem', position: 3, name: opts.name, item: pageUrl },
      ],
    },
  ];
}
