import { useTranslations } from 'next-intl';
import { ATTRACTION } from '@/lib/site';

export default function Reviews() {
  const t = useTranslations('reviews');

  return (
    <section id="reviews" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8 mx-auto" style={{ background: 'var(--accent)' }} />

        <div
          className="rounded-2xl p-8 sm:p-10"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex items-center justify-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <svg
                key={i}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill={i <= Math.round(ATTRACTION.rating) ? '#f0b429' : 'var(--border-color)'}
                stroke="none"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>

          <p className="font-display text-4xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
            {ATTRACTION.rating.toFixed(1)}
            <span className="text-xl font-medium" style={{ color: 'var(--text-secondary)' }}> / 5</span>
          </p>
          <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
            {t('count', { count: ATTRACTION.ratingCount.toLocaleString() })}
          </p>

          <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {t('note')}
          </p>

          <div className="mt-6 flex justify-center">
            <a
              href={ATTRACTION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
              style={{ color: 'var(--accent)', border: '1px solid var(--accent)' }}
            >
              <span>{t('moreReviews')}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
