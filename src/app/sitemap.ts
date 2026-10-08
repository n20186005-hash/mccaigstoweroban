import type { MetadataRoute } from 'next';
import { routing, TOPIC_SLUGS } from '@/i18n/routing';
import { SITE_URL, HREFLANG } from '@/lib/site';

const LEGAL_SLUGS = ['privacy-policy', 'terms-of-service'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', ...TOPIC_SLUGS.map((s) => `/${s}`), ...LEGAL_SLUGS.map((s) => `/${s}`)];

  const entries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    const languages: Record<string, string> = {};
    (Object.keys(HREFLANG) as Array<keyof typeof HREFLANG>).forEach((locale) => {
      languages[HREFLANG[locale]] = `${SITE_URL}/${locale}${path === '/' ? '' : path}`;
    });
    languages['x-default'] = `${SITE_URL}/en${path === '/' ? '' : path}`;

    entries.push({
      url: `${SITE_URL}/en${path === '/' ? '' : path}`,
      lastModified: '2026-10-08',
      changeFrequency: path === '/' ? 'monthly' : 'yearly',
      priority: path === '/' ? 1 : 0.8,
      alternates: { languages },
    });
  }

  return entries;
}
