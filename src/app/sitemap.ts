import type { MetadataRoute } from 'next';
import { routing, TOPIC_SLUGS } from '@/i18n/routing';
import { travelMapPath } from '@/content/travel-map';
import { nearbyPlaces } from '@/content/nearby';
import { buildAlternates } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    travelMapPath,
    ...TOPIC_SLUGS.map((slug) => `/${slug}`),
    '/privacy-policy',
    '/terms-of-service',
    '/nearby',
    ...nearbyPlaces.map(({ slug }) => `/nearby/${slug}`),
  ];

  return paths.flatMap((path) => routing.locales.map((locale) => {
    const { canonical, languages } = buildAlternates(locale, path);
    return { url: canonical, alternates: { languages } };
  }));
}
