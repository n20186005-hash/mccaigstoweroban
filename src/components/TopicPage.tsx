import { useLocale } from 'next-intl';
import type { Locale, TopicSlug } from '@/i18n/routing';
import { nearbyPlaces, nearbyUi } from '@/content/nearby';
import Header from './Header';
import Footer from './Footer';
import { getTopic, topicUi, topicList } from '@/content/topics';
import {
  ATTRACTION,
  OG_LOCALE,
  SITE_NAME,
  SITE_URL,
  SOURCES,
  breadcrumbJsonLd,
  buildAlternates,
  faqJsonLd,
  localizedUrl,
  webpageJsonLd,
} from '@/lib/site';

type Props = { slug: TopicSlug };

const obanSectionLinks: Record<string, string[]> = {
  distillery: ['oban-distillery'],
  castles: ['dunollie-castle', 'dunstaffnage-castle', 'gylen-castle'],
  islands: ['kerrera', 'lismore', 'iona-abbey'],
  shoreline: ['ganavan-sands'],
  further: ['kilchurn-castle', 'st-conans-kirk', 'kilmartin-museum'],
  rainy: ['oban-war-peace-museum'],
};

export default function TopicPage({ slug }: Props) {
  const locale = useLocale() as Locale;
  const ui = topicUi[locale];
  const topic = getTopic(locale, slug);
  const related = topicList(locale).filter((item) => item.slug !== slug);
  const homeHref = `/${locale}`;
  const path = `/${slug}`;
  const isTowerGuide = slug !== 'things-to-do-in-oban';
  const isChinese = locale === 'zh';
  const reviewHref = isTowerGuide
    ? ATTRACTION.mapsUrl
    : 'https://www.google.com/maps/search/?api=1&query=Oban%2C%20Argyll%20and%20Bute%2C%20Scotland';

  const breadcrumb = [
    { name: SITE_NAME, path: '/' },
    { name: topic.navTitle, path },
  ];

  return (
    <>
      <Header solid />
      <main>
        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-28">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: faqJsonLd(topic.faq),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: topic.h1,
                description: topic.metaDescription,
                url: localizedUrl(locale, path),
                image: ATTRACTION.image,
                datePublished: '2026-10-08',
                dateModified: '2026-10-08',
                inLanguage: locale === 'zh' ? 'zh-CN' : 'en-GB',
                articleSection: 'Travel guide',
                publisher: {
                  '@type': 'Organization',
                  name: 'Independent Oban tourism research project',
                  url: SITE_URL,
                },
                about: { '@id': `${SITE_URL}/#attraction` },
              }),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: webpageJsonLd(locale, path),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: breadcrumbJsonLd(locale, path, breadcrumb),
            }}
          />

          <a
            href={homeHref}
            className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-opacity hover:opacity-70"
            style={{ color: 'var(--accent)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            {ui.backToHome}
          </a>

          <nav aria-label="breadcrumb" className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
            {ui.home} · {topic.navTitle}
          </nav>

          <h1
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {topic.h1}
          </h1>
          <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

          <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
            {topic.standfirst}
          </p>

          <p className="text-xs mb-10" style={{ color: 'var(--text-muted)' }}>
            {ui.updated}: {topic.updated}
          </p>

          <div
            className="rounded-2xl p-6 mb-12"
            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
          >
            <h2 className="font-display text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {ui.quickFacts}
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {isTowerGuide && (
                <>
                  <div>
                    <dt className="text-xs mb-1">{isChinese ? '管理主体' : 'Site operator'}</dt>
                    <dd className="text-sm font-medium">{isChinese ? '阿盖尔-比特议会' : ATTRACTION.managedBy}</dd>
                  </div>
                  <div>
                    <dt className="text-xs mb-1">{isChinese ? '地址' : 'Address'}</dt>
                    <dd className="text-sm font-medium">{ATTRACTION.addressFull}</dd>
                  </div>
                </>
              )}
              {topic.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{fact.label}</dt>
                  <dd className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {locale === 'en' && slug === 'mccaigs-tower-walk' && (
            <section className="rounded-2xl p-6 mb-12" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
              <h2 className="font-display text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Optional private guided walk</h2>
              <p className="leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                Prefer a guide? This private Oban walking tour includes a stop of about 20 minutes at McCaig’s Tower. Meet at North Pier Harbour Master’s Office. The tour has a separate guide fee; it is not an admission ticket. The tower remains free to visit independently.
              </p>
              <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>Affiliate link: we may earn a commission if you book. Booking and payment are handled separately by Viator; its privacy policy applies.</p>
              <a href="https://www.viator.com/tours/Oban/Best-of-Oban-2-5-Hour-Guided-Driving-Tour/d4255-101332P4?pid=P00339361&amp;mcid=42383&amp;medium=link&amp;campaign=mccaigstoweroban-guided-walk" target="_blank" rel="sponsored noopener noreferrer" className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-full font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" style={{ background: '#075d50' }}>View guided walk on Viator →</a>
            </section>
          )}

          {topic.sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-12">
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph, i) => (
                <p key={i} className="mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul
                  className="rounded-xl p-5 sm:p-6 space-y-2"
                  style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                >
                  {section.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--accent)' }}
                      />
                      <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {!isTowerGuide && obanSectionLinks[section.id] && (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2" style={{ color: 'var(--accent)' }}>
                  {nearbyPlaces.filter(({ slug: place }) => obanSectionLinks[section.id].includes(place)).map((place) => (
                    <li key={place.slug}><a href={`/${locale}/nearby/${place.slug}`} className="hover:underline">{place[locale].name} →</a></li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-12">
            <h2 className="font-display text-2xl font-semibold mb-4">{isChinese ? '游客评价与交通' : 'Visitor reviews and directions'}</h2>
            {isTowerGuide && (
              <p className="mb-2">
                {ATTRACTION.rating} ({ATTRACTION.ratingCount.toLocaleString('en-GB')}) · {ATTRACTION.ratingSource} · {isChinese ? '2026年10月' : ATTRACTION.ratingChecked}
              </p>
            )}
            <p className="mb-2 leading-relaxed">
              {isTowerGuide
                ? isChinese
                  ? '从奥本火车站或渡轮码头步行，经镇中心前往邓克拉根路。最后一段上坡较陡，自驾请按山顶停车标示行驶。'
                  : 'From Oban station or the ferry terminal, walk through the town centre towards Duncraggan Road. The last section climbs steeply. Drivers can follow signs for the hilltop car park.'
                : isChinese
                  ? '从奥本火车站和渡轮码头可沿海滨步行前往市中心。岛屿、沙滩和城堡的到达方式见各景点专页。'
                  : 'From Oban station and the ferry terminal, the waterfront leads into town. Use the attraction pages for individual island, beach and castle directions.'}
            </p>
            <a href={reviewHref} className="block mb-4 text-sm hover:underline" style={{ color: 'var(--accent)' }}>
              {isTowerGuide ? nearbyUi[locale].seeReviews : ui.viewOnMap}
            </a>
            <div
              className="map-container relative rounded-xl overflow-hidden mb-4"
              style={{ border: '1px solid var(--map-border)' }}
            >
              <iframe
                src={ATTRACTION.embedUrl}
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Google Maps — ${SITE_NAME}`}
              />
            </div>
            <a
              href={ATTRACTION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              {ui.viewOnMap} →
            </a>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
              {ui.moreInSeries}
            </h2>
            <a href={`/${locale}/nearby`} className="inline-block mb-5 text-sm font-medium hover:underline" style={{ color: 'var(--accent)' }}>
              {nearbyUi[locale].all} →
            </a>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={homeHref}
                className="rounded-xl p-5 transition-shadow hover:shadow-md"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
              >
                <p className="font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                  {SITE_NAME}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {ui.readGuide} →
                </p>
              </a>
              {related.map((item) => (
                <a
                  key={item.slug}
                  href={`${homeHref}/${item.slug}`}
                  className="rounded-xl p-5 transition-shadow hover:shadow-md"
                  style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                >
                  <p className="font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    {item.navTitle}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {ui.learnMore} →
                  </p>
                </a>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
              {ui.faq}
            </h2>
            <div className="space-y-3">
              {topic.faq.map((item) => (
                <details
                  key={item.q}
                  className="rounded-xl p-5"
                  style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                >
                  <summary className="font-medium cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                    {item.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {ui.sources}
            </h2>
            <div className="flex flex-col gap-2">
              {SOURCES.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {source.label}
                </a>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

/** Reused by the four route files for consistent metadata. */
export function buildTopicMetadata(locale: Locale, slug: TopicSlug) {
  const topic = getTopic(locale, slug);
  const path = `/${slug}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: topic.metaTitle,
    description: topic.metaDescription,
    alternates: buildAlternates(locale, path),
    openGraph: {
      title: topic.metaTitle,
      description: topic.metaDescription,
      url: localizedUrl(locale, path),
      siteName: `${SITE_NAME} — Oban Visitor Guide`,
      locale: OG_LOCALE[locale],
      type: 'article' as const,
      images: [ATTRACTION.image],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: topic.metaTitle,
      description: topic.metaDescription,
      images: [ATTRACTION.image],
    },
  };
}
