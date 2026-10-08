import { useLocale } from 'next-intl';
import type { Locale, TopicSlug } from '@/i18n/routing';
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

export default function TopicPage({ slug }: Props) {
  const locale = useLocale() as Locale;
  const ui = topicUi[locale];
  const topic = getTopic(locale, slug);
  const related = topicList(locale).filter((item) => item.slug !== slug);
  const homeHref = `/${locale}`;
  const path = `/${slug}`;

  const breadcrumb = [
    { name: SITE_NAME, path: '/' },
    { name: topic.navTitle, path },
  ];

  return (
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
          {topic.quickFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{fact.label}</dt>
              <dd className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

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
        </section>
      ))}

      <section className="mb-12">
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
