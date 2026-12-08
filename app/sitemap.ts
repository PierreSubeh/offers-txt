import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const updated = new Date('2026-12-08T00:00:00Z');
  const main: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '', priority: 1, freq: 'weekly' },
    { path: '/promo-code-checker', priority: 0.9, freq: 'weekly' },
    { path: '/promo-code-page-generator', priority: 0.9, freq: 'weekly' },
    { path: '/guides', priority: 0.8, freq: 'weekly' },
    { path: '/spec', priority: 0.6, freq: 'monthly' },
    { path: '/validator', priority: 0.5, freq: 'monthly' },
    { path: '/registry', priority: 0.5, freq: 'hourly' },
    { path: '/agents', priority: 0.5, freq: 'monthly' },
    { path: '/about', priority: 0.4, freq: 'monthly' },
    { path: '/offers', priority: 0.3, freq: 'monthly' },
  ];
  return [
    ...main.map((p) => ({ url: `${base}${p.path}`, lastModified: updated, changeFrequency: p.freq, priority: p.priority })),
    ...GUIDES.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: new Date(`${g.modified}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
