import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { nearbyPlaces, nearbyUi } from '@/content/nearby';
import { travelMapPath } from '@/content/travel-map';
import { topicList, topicUi } from '@/content/topics';

export default function TopicLinks() {
  const locale = useLocale() as Locale;
  const ui = topicUi[locale];
  const topics = topicList(locale);
  const nearby = nearbyUi[locale];
  const featured = nearbyPlaces.filter(({ slug }) =>
    ['oban-distillery', 'dunollie-castle', 'ganavan-sands'].includes(slug)
  );

  return (
    <>
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {ui.moreInSeries}
          </h2>
          <p className="mb-8 text-sm" style={{ color: 'var(--text-muted)' }}>
            {ui.learnMore}
          </p>
          <a
            href={`/${locale}${travelMapPath}`}
            className="mb-4 inline-flex min-h-12 items-center rounded-md py-2 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {locale === 'zh' ? '奥本旅行地图与 5 条主题路线' : 'Oban travel map and five routes'}
          </a>
          <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topics.map((topic) => (
              <a
                key={topic.slug}
                href={`/${locale}/${topic.slug}`}
                className="rounded-2xl p-6 h-full flex flex-col transition-shadow hover:shadow-md"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
              >
                <h3 className="font-display text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                  {topic.navTitle}
                </h3>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>
                  {topic.standfirst}
                </p>
                <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
                  {ui.readGuide} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="nearby" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-3">{nearby.title}</h2>
          <p className="mb-8 text-sm" style={{ color: 'var(--text-secondary)' }}>{nearby.description}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featured.map(({ slug, [locale]: place }) => (
              <li key={slug}>
                <a href={`/${locale}/nearby/${slug}`} className="block h-full rounded-2xl p-6 border hover:shadow-md"
                  style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                  <h3 className="font-display text-lg font-semibold mb-2">{place.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{place.intro}</p>
                </a>
              </li>
            ))}
          </ul>
          <a href={`/${locale}/nearby`} className="inline-block mt-6 text-sm font-medium hover:underline" style={{ color: 'var(--accent)' }}>
            {nearby.all} →
          </a>
        </div>
      </section>
    </>
  );
}
