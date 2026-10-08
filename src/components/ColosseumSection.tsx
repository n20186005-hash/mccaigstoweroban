import { useTranslations, useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';

export default function ColosseumSection() {
  const t = useTranslations('colosseum');
  const locale = useLocale() as Locale;

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        {(['one', 'two', 'three'] as const).map((block, i) => (
          <div key={block} className={i > 0 ? 'mt-8' : ''}>
            <h3
              className="font-display text-xl font-semibold mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {t(`${block}.title`)}
            </h3>
            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              {t(`${block}.body`)}
            </p>
          </div>
        ))}

        <ul
          className="rounded-xl p-5 sm:p-6 space-y-2 mb-8"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
        >
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="flex items-start gap-3">
              <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
              <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {t(`diff.${n}`)}
              </span>
            </li>
          ))}
        </ul>

        <a
          href={`/${locale}/mccaigs-tower-history`}
          className="inline-flex items-center gap-2 font-medium hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          {t('readMore')}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>
    </section>
  );
}
