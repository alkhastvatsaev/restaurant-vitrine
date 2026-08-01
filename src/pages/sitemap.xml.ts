import type { APIRoute } from 'astro';
import site from '../config/site';

/** Sitemap plat exigé par le cahier des charges (en plus de sitemap-index Astro). */
export const GET: APIRoute = () => {
  const base = site.seo.siteUrl.replace(/\/$/, '');
  const urls = ['/', '/carte', '/contact'];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${path === '/' ? base : `${base}${path}`}</loc>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
