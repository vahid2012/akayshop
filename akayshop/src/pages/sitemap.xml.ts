import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { BRANDS } from '../data/brands';
import { CATEGORIES } from '../data/categories';

export const GET: APIRoute = () => {
  const staticPages = ['', 'brands/', 'categories/', 'wholesale-order/', 'articles/', 'about/', 'contact/', 'delivery/', 'faq/'];
  const brandPages = BRANDS.map((b) => `brands/${b.slug}/`);
  const catPages = CATEGORIES.map((c) => `categories/${c.slug}/`);
  const articlePages = [
    'articles/wholesale-guide-turkey/',
    'articles/turkish-brands-overview/',
    'articles/skincare-selection-guide/',
    'articles/authenticity-check/',
    'articles/wholesale-for-stores/',
  ];

  const all = [...staticPages, ...brandPages, ...catPages, ...articlePages];

  // lastmod is intentionally omitted until each URL has a trustworthy
  // content-modified date. Publishing the build date for every URL is misleading.

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (p) => `  <url>
    <loc>${SITE.url}/${p}</loc>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
