import Header from '@/components/Header';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { nearbyPlaces, nearbyUi } from '@/content/nearby';
import { breadcrumbJsonLd, buildAlternates, faqJsonLd, localizedUrl, OG_LOCALE, webpageJsonLd } from '@/lib/site';

type Props = { params: Promise<{ locale: string; place: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ place: slug }));
}

async function getPlace(params: Props['params']) {
  const { locale, place } = await params;
  const record = nearbyPlaces.find(({ slug }) => slug === place);
  if (!record || (locale !== 'en' && locale !== 'zh')) notFound();
  return { locale, record, copy: record[locale], path: `/nearby/${place}` } as const;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, record, copy, path } = await getPlace(params);
  const title = locale === 'zh' ? `${copy.name}怎么玩？游览路线与实用攻略` : `Things to Do at ${copy.name} | Visitor Guide`;
  const images = record.image ? [record.image] : undefined;
  return {
    title,
    description: copy.intro,
    alternates: buildAlternates(locale, path),
    openGraph: { title, description: copy.intro, url: localizedUrl(locale, path), locale: OG_LOCALE[locale], images },
    twitter: { title, description: copy.intro, images },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, record, copy, path } = await getPlace(params);
  setRequestLocale(locale);
  const ui = nearbyUi[locale];
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(record.mapQuery)}`;
  const zh = locale === 'zh';
  const duration = zh ? `建议停留 ${copy.duration} 分钟` : `Allow ${copy.duration} minutes`;
  const contents = [
    ['visit', zh ? '特色玩法' : 'Things to do'],
    ['route', zh ? '行程安排' : 'Itinerary'],
    ['timing', zh ? '到访时间' : 'When to go'],
    ['facts', ui.facts], ['transport', ui.transport], ['faq', ui.faq], ['map', ui.mapHeading],
  ];
  const answers = [copy.arrival, copy.visit, copy.photoTip, copy.access, copy.walk];
  const faq = [
    { q: copy.faqQuestion, a: copy.faqAnswer },
    ...ui.questions.map((q, i) => ({ q, a: answers[i] })),
    { q: ui.noticeQuestion, a: copy.notice },
    { q: ui.stayQuestion, a: copy.stay },
    { q: zh ? '游览要预留多久？' : 'How long should I set aside?', a: duration + (zh ? '。' : '. ') + copy.bestTime },
    { q: zh ? '还可以顺路去哪里？' : 'What else fits into the same trip?', a: copy.pairing },
    { q: zh ? '时间有限，怎么取舍？' : 'What should I prioritise with limited time?', a: copy.choice },
    { q: copy.practicalQuestion, a: copy.practicalAnswer },
  ];
  const related = nearbyPlaces.filter((place) => place.slug !== record.slug && place[locale].region === copy.region).slice(0, 4);
  const companion = nearbyPlaces.find((place) => place.slug === record.companion);
  const accent = { color: 'var(--accent)' };
  const heading = 'font-display text-2xl sm:text-3xl font-semibold mb-4';
  const basicFacts = [
    [ui.type, copy.type],
    [ui.region, copy.region],
    [ui.place, copy.address],
    [ui.managed, copy.manager || copy.management],
    [ui.hours, copy.hours],
    [ui.price, copy.price],
  ];

  return (
    <article id="guide" className="scroll-mt-24 [&_section]:scroll-mt-24 [&_p]:leading-relaxed">
      <Header solid placeName={copy.name} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webpageJsonLd(locale, path) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(locale, path, [
        { name: locale === 'zh' ? '麦凯格塔' : 'McCaig’s Tower', path: '/' },
        { name: ui.title, path: '/nearby' },
        { name: copy.name, path },
      ]) }} />
      <header className="mb-10">
        <a className="inline-block mb-6 text-sm hover:underline" href={`/${locale}/nearby`} style={accent}>← {ui.all}</a>
        <p className="text-sm mb-2" style={accent}>{copy.region}</p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">{zh ? `${copy.name}怎么玩？` : `Things to Do at ${copy.name}`}</h1>
        <p className="text-xl leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>{copy.tagline}</p>
        <p className="text-sm mb-3">{duration} · {copy.hours}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li><a href={maps} className="hover:underline" style={accent}>{ui.map(copy.name)} →</a></li>
          <li><a href={maps} className="hover:underline" style={accent}>{ui.seeReviews} →</a></li>
        </ul>
      </header>

      {record.image && (
        <figure className="mb-10">
          <img className="w-full h-56 sm:h-[24rem] object-cover rounded-2xl" src={record.image} alt={copy.name} />
          {record.imageSource && <figcaption className="mt-2 text-xs">
            <a href={record.imageSource} className="hover:underline" style={accent}>{ui.imageSource}</a>
          </figcaption>}
        </figure>
      )}

      <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm mb-8" style={accent}>
        {contents.map(([id,label]) => <a key={id} className="underline underline-offset-4" href={'#'+id}>{label}</a>)}
      </nav>
      <section className="mb-8">
        <h2 className={heading}>{zh ? `为什么值得去${copy.name}？` : `Why visit ${copy.name}?`}</h2>
        <p>{copy.intro}</p>
        <p className="mt-3">{copy.history}</p>
      </section>
      <section className="rounded-2xl p-6 sm:p-8 mb-10 border" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
        <h2 className={heading}>{ui.about(copy.name)}</h2>
        <p className="font-medium">
          {copy.management}
          {record.managementSource && <> <a href={record.managementSource} className="underline" style={accent}>{ui.seeOperator}</a></>}
        </p>
      </section>

      <section id="visit" className="mb-10">
        <h2 className={heading}>{zh ? `${copy.name}的三种玩法` : `Three things to do at ${copy.name}`}</h2>
        {[[ui.highlights, copy.highlight, copy.features], [copy.activity, copy.experience], [ui.onsite, copy.onsite]].map(([title,...paras], i) => (
          <div key={title} className="my-6">
            <h3 className="font-display text-xl font-semibold mb-2"><span style={accent}>0{i+1}. </span>{title}</h3>
            {paras.map(para => <p className="mb-2" key={para}>{para}</p>)}
          </div>
        ))}
      </section>
      <section id="route" className="mb-10">
        <h2 className={heading}>{zh ? '建议行程与当地体验' : 'Suggested itinerary and local experiences'}</h2>
        <h3 className="font-semibold mb-3">{zh ? '只游这一站' : 'A focused visit'} · {duration}</h3>
        <ol className="list-decimal pl-6 space-y-2 leading-relaxed">
          <li>{copy.visit}</li>
          <li>{copy.walk}</li>
          <li>{copy.finish}</li>
        </ol>
        <h3 className="font-semibold mt-6 mb-2">{ui.pairing}</h3>
        <p className="leading-relaxed">{copy.pairing}</p>
        {companion && (
          <a href={`/${locale}/nearby/${companion.slug}`} className="inline-block mt-3 underline" style={accent}>
            {companion[locale].name} →
          </a>
        )}
      </section>
      <section id="timing" className="mb-10">
        <h2 className={heading}>{zh ? '什么时候去最好？' : 'Best time to visit'}</h2>
        <p>{copy.bestTime}</p>
      </section>
      <section id="facts" className="rounded-2xl p-6 mb-10 border" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
        <h2 className={heading}>{ui.facts}</h2>
        <table className="w-full text-sm text-left">
          <tbody>
            {basicFacts.map(([label, value]) => (
              <tr key={label} className="align-top border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                <th scope="row" className="py-3 pr-4 font-semibold w-1/3">{label}</th>
                <td className="py-3">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mb-10">
        <h2 className={heading}>{ui.hours}</h2>
        <p>{copy.hours}</p>
        <a href={record.source} className="inline-block mt-2 underline" style={accent}>{ui.seeOperator}</a>
      </section>
      <section className="mb-10">
        <h2 className={heading}>{ui.price}</h2>
        <p>{copy.price}</p>
        <p className="mt-2">{copy.access}</p>
      </section>
      <section id="transport" className="mb-10">
        <h2 className={heading}>{ui.transport}</h2>
        <p>{copy.arrival}</p>
      </section>
      <section className="mb-10">
        <h2 className={heading}>{ui.notice}</h2>
        <p>{copy.notice}</p>
      </section>
      <section className="mb-10">
        <h2 className={heading}>{ui.photos}</h2>
        <p>{copy.photoTip}</p>
      </section>
      <section className="mb-10">
        <h2 className={heading}>{ui.stay}</h2>
        <p>{copy.stay}</p>
      </section>
      <section className="mb-10">
        <h2 className={heading}>{ui.reviews}</h2>
        <a href={maps} className="underline" style={accent}>{ui.seeReviews}</a>
      </section>
      <section className="mb-10">
        <h2 className={heading}>{zh ? '值得专程去吗？要留多久？' : 'Is it worth a detour? How long to allow'}</h2>
        <p>{duration}{zh ? '。' : '. '}{copy.choice}</p>
      </section>
      <section id="faq" className="mb-10">
        <h2 className={heading}>{ui.faq}</h2>
        <div className="space-y-3">
          {faq.map(({ q, a }, i) => (
            <details key={q} className="rounded-xl p-5 border" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
              <summary className="font-medium cursor-pointer">{q}</summary>
              <p className="mt-3">{a}</p>
              {i === 4 && <a href={record.source} className="underline" style={accent}>{ui.seeOperator}</a>}
            </details>
          ))}
        </div>
      </section>
      <section id="map" className="mb-10">
        <h2 className={heading}>{ui.mapHeading}</h2>
        <p className="mb-2">{copy.address}</p>
        <a href={maps} className="underline" style={accent}>{ui.map(copy.name)} →</a>
      </section>
      <section>
        <h2 className={heading}>{ui.related}</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {related.map((place) => <li key={place.slug}><a className="hover:underline" href={`/${locale}/nearby/${place.slug}`} style={accent}>{place[locale].name}</a></li>)}
          <li><a className="hover:underline" href={`/${locale}/nearby`} style={accent}>{ui.all}</a></li>
        </ul>
      </section>
    </article>
  );
}
