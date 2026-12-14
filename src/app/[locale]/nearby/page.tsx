import Header from '@/components/Header';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { nearbyPlaces, nearbyUi } from '@/content/nearby';
import { buildAlternates, localizedUrl, OG_LOCALE } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'zh') notFound();
  const { title, description } = nearbyUi[locale];
  return {
    title,
    description,
    alternates: buildAlternates(locale, '/nearby'),
    openGraph: { title, description, url: localizedUrl(locale, '/nearby'), locale: OG_LOCALE[locale] },
    twitter: { title, description },
  };
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'zh') notFound();
  setRequestLocale(locale);
  const ui = nearbyUi[locale];
  const regions = new Map<string, typeof nearbyPlaces>();

  for (const place of nearbyPlaces) {
    const region = place[locale].region;
    const group = regions.get(region) ?? [];
    group.push(place);
    regions.set(region, group);
  }

  return (
    <article>
      <Header solid />
      <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">{ui.title}</h1>
      <p className="mb-10" style={{ color: 'var(--text-secondary)' }}>{ui.description}</p>
      {[...regions].map(([region, places]) => (
        <section key={region} className="mb-12">
          <h2 className="font-display text-2xl font-semibold mb-4">{region}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {places.map(({ slug, [locale]: copy }) => (
              <li key={slug}>
                <a href={`/${locale}/nearby/${slug}`} className="block h-full rounded-xl border p-5 hover:shadow-md"
                  style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                  <h3 className="font-display text-lg font-semibold mb-2">{copy.name}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
