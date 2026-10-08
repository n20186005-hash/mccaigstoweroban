import type { Locale } from '@/i18n/routing';

/** Canonical origin (with `www`) — this is the host indexed by Google Search Console. */
export const SITE_URL = 'https://www.mccaigstoweroban.com';

export const SITE_NAME = "McCaig's Tower & Battery Hill";

/**
 * Single source of truth for the attraction facts (NAP + geo + rating snapshot).
 * Last verified against Google Maps and public records in October 2026.
 */
export const ATTRACTION = {
  name: "McCaig's Tower & Battery Hill",
  shortName: "McCaig's Tower",
  alternateNames: [
    "McCaig's Tower",
    "McCaig's Folly",
    'Oban Colosseum',
    'Colosseum of Oban',
    'Battery Hill, Oban',
  ],
  attractionType: 'Historic Landmark',
  typeValue: 'Historic landmark, architectural folly, viewpoint',
  streetAddress: 'Duncraggan Rd',
  addressLocality: 'Oban',
  addressRegion: 'Argyll and Bute',
  addressCountry: 'GB',
  postalCode: 'PA34 5DP',
  addressFull: 'Duncraggan Rd, Oban PA34 5DP, United Kingdom',
  countryValue: 'United Kingdom (Scotland)',
  cityValue: 'Oban, Argyll and Bute, Scotland',
  latitude: 56.4175,
  longitude: -5.4719,
  plusCode: 'CG8J+58 Oban, United Kingdom',
  /** Approximate; the site is open hillside above the town. */
  openingHours: 'Open access, all year',
  admission: 'Free — no entrance ticket',
  listedStatus: 'Category B listed building (Historic Environment Scotland)',
  managedBy: 'Argyll and Bute Council',
  rating: 4.5,
  ratingCount: 6033,
  ratingSource: 'Google Maps',
  ratingChecked: 'October 2026',
  image: `${SITE_URL}/gallery/mccaigs-tower-battery-hill-1.jpg`,
  imageGallery: Array.from(
    { length: 17 },
    (_, i) => `${SITE_URL}/gallery/mccaigs-tower-battery-hill-${i + 1}.jpg`
  ),
  mapsUrl: 'https://maps.app.goo.gl/z3MX3jxzGskVNvsbA',
  embedUrl:
    "https://maps.google.com/maps?q=McCaig's+Tower+Oban+PA34+5DP&output=embed",
} as const;

/** Official / authoritative outbound sources. */
export const SOURCES = [
  {
    label: 'Historic Environment Scotland — listed building record search',
    href: 'https://portal.historicenvironment.scot/',
  },
  {
    label: 'Argyll and Bute Council',
    href: 'https://www.argyll-bute.gov.uk/',
  },
  {
    label: 'VisitScotland — Oban tourism',
    href: 'https://www.visitscotland.com/destinations-maps/oban/',
  },
  {
    label: 'Oban & Lorn tourism (Wild About Argyll)',
    href: 'https://www.wildaboutargyll.co.uk/visit/oban-lorn-isles/',
  },
  {
    label: 'Trove Scotland — national records',
    href: 'https://www.trove.scot/',
  },
] as const;

/** BCP-47 hreflang tag per locale. */
export const HREFLANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
};

export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_GB',
  zh: 'zh_CN',
};

/** Builds a localized absolute URL. `path` must start with `/`. */
export function localizedUrl(locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}/${locale}${clean}`;
}

/** Self-referencing canonical + hreflang set (x-default points at the English page). */
export function buildAlternates(locale: Locale, path: string): {
  canonical: string;
  languages: Record<string, string>;
} {
  const languages: Record<string, string> = {};
  (Object.keys(HREFLANG) as Locale[]).forEach((l) => {
    languages[HREFLANG[l]] = localizedUrl(l, path);
  });
  languages['x-default'] = localizedUrl('en', path);

  return {
    canonical: localizedUrl(locale, path),
    languages,
  };
}

/** JSON-LD helper rendered with `<script type="application/ld+json">`. */
function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function touristAttractionJsonLd() {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': ['TouristAttraction', 'HistoricalLandmark', 'Place'],
    '@id': `${SITE_URL}/#attraction`,
    name: ATTRACTION.name,
    alternateName: ATTRACTION.alternateNames,
    description:
      "Open hillside folly above Oban Bay built between 1897 and 1902 by banker John Stuart McCaig, with panoramic views over Oban, the Isle of Mull, Kerrera and Lismore.",
    url: `${SITE_URL}/en`,
    image: ATTRACTION.imageGallery,
    isAccessibleForFree: true,
    publicAccess: true,
    touristType: ['Independent travellers', 'Families', 'Photographers'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: ATTRACTION.streetAddress,
      addressLocality: ATTRACTION.addressLocality,
      addressRegion: ATTRACTION.addressRegion,
      postalCode: ATTRACTION.postalCode,
      addressCountry: ATTRACTION.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ATTRACTION.latitude,
      longitude: ATTRACTION.longitude,
    },
    hasMap: ATTRACTION.mapsUrl,
    sameAs: [ATTRACTION.mapsUrl, 'https://en.wikipedia.org/wiki/McCaig%27s_Tower'],
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Listed building status',
        value: ATTRACTION.listedStatus,
      },
      {
        '@type': 'PropertyValue',
        name: 'Managed by',
        value: ATTRACTION.managedBy,
      },
    ],
    openingHours: ATTRACTION.openingHours,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ATTRACTION.rating,
      reviewCount: ATTRACTION.ratingCount,
      bestRating: 5,
      worstRating: 1,
      provider: {
        '@type': 'Organization',
        name: ATTRACTION.ratingSource,
      },
      dateCreated: '2026-10',
    },
  });
}

export function websiteJsonLd() {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${SITE_NAME} — Oban Visitor Guide`,
    inLanguage: ['en-GB', 'zh-CN'],
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Independent Oban tourism research project',
      url: SITE_URL,
    },
  });
}

export function webpageJsonLd(locale: Locale, path: string) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${localizedUrl(locale, path)}#webpage`,
    url: localizedUrl(locale, path),
    name: SITE_NAME,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    inLanguage: HREFLANG[locale],
  });
}

export function breadcrumbJsonLd(
  locale: Locale,
  path: string,
  crumbs: Array<{ name: string; path: string }>
) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: localizedUrl(locale, crumb.path),
    })),
  });
}

export function faqJsonLd(items: Array<{ q: string; a: string }>) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  });
}
