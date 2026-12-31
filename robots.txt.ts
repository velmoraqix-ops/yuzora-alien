import { siteConfig } from '../data/site';

export const GET = (): Response => {
  const base = siteConfig.siteUrl.replace(/\/$/, '');
  const text = base
    ? `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
    : `User-agent: *\nAllow: /\n\n# Sitemap tersedia di /sitemap.xml. Baris Sitemap absolut diaktifkan\n# otomatis setelah domain resmi diisi di src/data/site.ts (siteConfig.siteUrl).\n`;

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
