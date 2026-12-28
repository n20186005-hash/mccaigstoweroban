import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zh'],
  defaultLocale: 'en',
  localePrefix: {
    mode: 'always',
  },
  // English is the international default; do not vary `/` by Accept-Language.
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
    '/nearby': '/nearby',
    '/oban-travel-map': '/oban-travel-map',
    '/nearby/[place]': '/nearby/[place]',
    '/things-to-do-in-oban': '/things-to-do-in-oban',
    '/mccaigs-tower-walk': '/mccaigs-tower-walk',
    '/mccaigs-tower-history': '/mccaigs-tower-history',
    '/mccaigs-tower-parking': '/mccaigs-tower-parking',
  },
});

export type Locale = (typeof routing.locales)[number];

/** All long-tail topic routes, used for sitemaps and internal linking. */
export const TOPIC_SLUGS = [
  'things-to-do-in-oban',
  'mccaigs-tower-walk',
  'mccaigs-tower-history',
  'mccaigs-tower-parking',
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];
