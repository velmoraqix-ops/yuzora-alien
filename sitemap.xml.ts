export const GET = async (): Promise<Response> => {
  const { articles } = await import('../data/education');
  const { siteConfig } = await import('../data/site');
  const base = siteConfig.siteUrl.replace(/\/$/, '');

  const staticRoutes = [
    { url: '/', changefreq: 'weekly', priority: '1.0' },
    { url: '/tentang', changefreq: 'monthly', priority: '0.8' },
    { url: '/edukasi', changefreq: 'weekly', priority: '0.9' },
    { url: '/roadmap', changefreq: 'monthly', priority: '0.6' },
    { url: '/komunitas', changefreq: 'monthly', priority: '0.7' },
    { url: '/faq', changefreq: 'monthly', priority: '0.6' },
    { url: '/disclaimer', changefreq: 'monthly', priority: '0.5' },
  ];

  const articleRoutes = articles.map((art) => ({
    url: `/edukasi/${art.slug}`,
    lastmod: art.updatedAt,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const urls = [...staticRoutes, ...articleRoutes];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => {
    const loc = base ? `${base}${u.url}` : u.url;
    const lastmod = 'lastmod' in u && u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${loc}</loc>${lastmod}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
