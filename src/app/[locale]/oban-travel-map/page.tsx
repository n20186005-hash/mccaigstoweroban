import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { routing, type Locale } from '@/i18n/routing';
import { routePlace, routes, travelMapPath } from '@/content/travel-map';
import { buildAlternates, localizedUrl, OG_LOCALE } from '@/lib/site';

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  en: {
    heading: 'Oban Travel Map: Five Routes Around McCaig’s Tower and Beyond',
    title: 'Oban Travel Map & McCaig’s Tower | Five Routes',
    description: 'Plan five Oban routes with McCaig’s Tower, the seafront, woodland, family castles and Kilmartin Glen. Check travel times and opening days.',
    intro: 'With a few hours, combine the tower with the town centre or follow the gentler seafront. A half-day suits the family castles or woodland north of Oban. Give Kilmartin Glen most of a day, and check seasonal opening before putting hills, woods and beaches into the daylight.',
    back: 'Back to the McCaig’s Tower guide',
    map: 'Oban and its surroundings',
    caption: 'A guide to relative locations. Use the Google Maps links at each stop for navigation.',
    routes: 'Choose a route',
    directions: 'Open in Google Maps',
    practical: 'Before you set out',
    advice: 'Use the operator’s opening and booking pages, save the return timetable and an offline map, and check the forecast before climbing. Keep to signed paths through working farmland. In a coastal emergency, call 999 and ask for the Coastguard.',
    weather: 'Oban weather',
    access: 'Scottish Outdoor Access Code',
    coastguard: 'Coastguard advice',
    faq: 'Frequently asked questions',
    questions: [
      ['What can I do in an hour?', 'In clear daylight, go to McCaig’s Tower and allow time for the descent. For a gentler option, walk from North Pier along the Esplanade and turn back at the time that suits you.'],
      ['Is the walk to the tower step-free?', 'The town-centre climbs are steep and the most direct walking routes include steps. For a gentler outing, use the waterfront route.'],
      ['Which routes can I do without a car?', 'The culture and seafront routes work on foot. Check the 417 for the Ganavan return. Glasdrum’s closest bus stop is about 4 km away, and buses through Kilmartin are infrequent.'],
      ['Can children join the classic distillery tour?', 'The operator requires advance booking and sets a minimum age of eight. Check seasonal openings for the waterfront museums and castles when planning a family day.'],
      ['What can I do when the museums are closed?', 'In suitable weather, walk from North Pier via Corran Esplanade to the War Memorial and extend to Ganavan if conditions suit. The former Scottish Sea Life Sanctuary in Barcaldine closed permanently.'],
      ['Where does the Kerrera ferry depart?', 'The ferry leaves from Gallanach. Check CalMac’s return sailings and plan your transfer from the centre of Oban to Gallanach.'],
    ],
  },
  zh: {
    heading: '奥本旅行地图：从麦凯格塔出发，5 条路线游览海湾与周边',
    title: '奥本旅行地图｜麦凯格塔与 5 条主题路线',
    description: '用奥本旅行地图规划麦凯格塔、滨海散步、森林、亲子城堡与基尔马丁谷。按路线查时间、交通、预约和冬季开放。',
    intro: '只有几小时，可选塔楼加市区人文线，或走更平缓的滨海线。半天可以安排亲子城堡或奥本以北的林地；去基尔马丁谷则预留大半天。先查景点开放与预约时段，再把登塔、林间步道与沙滩排进白天。',
    back: '返回麦凯格塔导览',
    map: '奥本与周边方位',
    caption: '这张示意图标出地点的相对位置。实际导航请打开各站的 Google 地图。',
    routes: '选择一条路线',
    directions: '在 Google 地图打开',
    practical: '出发前准备',
    advice: '先查管理方开放和预约安排，保存回程班次及离线地图，再看天气决定是否登高。经过农地只走有标记的路线。海岸发生紧急情况时拨打 999，要求接通海岸警卫队。',
    weather: '奥本天气',
    access: '苏格兰户外通行守则',
    coastguard: '海岸警卫队安全指引',
    faq: '常见问题',
    questions: [
      ['只有一小时去哪？', '白天天气晴朗可看麦凯格塔，预留原路下坡时间。想走平缓路线，就从北码头沿海滨大道散步，按时间折返。'],
      ['去塔楼能全程避开台阶吗？', '市中心上塔的步行路线坡陡，最直接的路线有台阶。想走缓坡或平路，可优先选滨海线。'],
      ['没有车可以走哪些路线？', '人文线和滨海线可步行。加纳文回程查 417 公交。格拉斯德拉姆距最近站点约 4 公里，经过基尔马丁的公交班次也较少。'],
      ['小孩能参加酒厂经典团吗？', '经典团需要提前预约，参加者须年满 8 岁。可按季节开放安排滨海博物馆或城堡。'],
      ['博物馆关门时可以去哪里？', '天气允许时，从北码头沿科兰海滨大道走到战争纪念碑，风浪合适再延至加纳文。巴卡尔丁原苏格兰海洋生物保育中心已永久关闭。'],
      ['去凯雷拉岛要在哪儿坐船？', '渡轮从加拉纳克开出。先查 CalMac 回程船班，并安排奥本市中心到加拉纳克的接驳。'],
    ],
  },
};

const regions = [
  {
    title: { en: 'North · A828 and Loch Creran', zh: '北 · A828 与克雷伦湖' },
    detail: { en: 'Benderloch → Barcaldine → north shore', zh: '本德洛赫 → 巴卡尔丁 → 克雷伦湖北岸' },
    routes: ['woodland'],
  },
  {
    title: { en: 'West and north · Oban Bay', zh: '西与北 · 奥本湾' },
    detail: { en: 'North Pier → Esplanade → Ganavan, with castles to the north', zh: '北码头 → 海滨大道 → 加纳文，城堡位于北面' },
    routes: ['coast', 'family'],
  },
  {
    title: { en: 'East of the harbour · Battery Hill', zh: '港口以东 · 炮台山' },
    detail: { en: 'McCaig’s Tower above the town centre', zh: '麦凯格塔俯瞰市中心' },
    routes: ['culture'],
  },
  {
    title: { en: 'South · A816 and Kilmartin Glen', zh: '南 · A816 与基尔马丁谷' },
    detail: { en: 'Carnasserie → Kilmartin village → Dunadd', zh: '卡纳萨里 → 基尔马丁村 → 杜纳德' },
    routes: ['glen'],
  },
];

const routesById = new Map(routes.map((route) => [route.id, route]));
const routeColors: Record<string, string> = {
  culture: 'decoration-amber-600',
  woodland: 'decoration-emerald-600',
  coast: 'decoration-sky-600',
  family: 'decoration-orange-600',
  glen: 'decoration-violet-600',
};
const link = 'inline-flex min-h-12 items-center py-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2';
const panel = { background: 'var(--card-bg)', borderColor: 'var(--border-color)' };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

async function getLocale(params: PageProps['params']) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  return locale as Locale;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await getLocale(params);
  const { title, description } = copy[locale];
  const url = localizedUrl(locale, travelMapPath);
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, travelMapPath),
    openGraph: { title, description, url, type: 'article', locale: OG_LOCALE[locale] },
    twitter: { card: 'summary', title, description },
  };
}

export default async function TravelMapPage({ params }: PageProps) {
  const locale = await getLocale(params);
  setRequestLocale(locale);
  const ui = copy[locale];

  return (
    <>
      <Header solid placeName={locale === 'zh' ? '奥本旅行地图' : 'Oban Travel Map'} />
      <main id="guide" className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-28">
        <a href={'/' + locale} className={link}>{ui.back}</a>
        <h1 className="mb-4 mt-4 text-3xl font-bold leading-tight sm:text-5xl">{ui.heading}</h1>
        <p className="mb-8 text-lg leading-relaxed">{ui.intro}</p>

        <figure id="map" aria-labelledby="map-title" className="scroll-mt-20 rounded-2xl border p-4 sm:p-6" style={panel}>
          <h2 id="map-title" className="mb-4 text-2xl font-semibold">{ui.map}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {regions.map((region, index) => (
              <div key={region.title.en} className={'rounded-xl p-4 ' + (index === 0 || index === 3 ? 'sm:col-span-2' : '')} style={{ background: 'var(--bg-tertiary)' }}>
                <h3 className="font-semibold">{region.title[locale]}</h3>
                <p className="mt-1 text-sm">{region.detail[locale]}</p>
                <ul className="mt-1 flex flex-wrap gap-x-4">
                  {region.routes.map((id) => (
                    <li key={id}>
                      <a href={'#' + id} className={link + ' decoration-dashed decoration-2 ' + routeColors[id]}>
                        {routesById.get(id)?.title[locale]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{ui.caption}</figcaption>
        </figure>

        <section id="visit" aria-labelledby="routes-title" className="mt-10 scroll-mt-20">
          <h2 id="routes-title" className="mb-5 text-2xl font-semibold sm:text-3xl">{ui.routes}</h2>
          <div className="space-y-6">
            {routes.map((route) => (
              <section id={route.id} key={route.id} aria-labelledby={route.id + '-title'} className="scroll-mt-20 rounded-2xl border p-4 sm:p-6" style={panel}>
                <h3 id={route.id + '-title'} className="text-xl font-bold sm:text-2xl">{route.title[locale]}</h3>
                <p className="mt-2 font-semibold">{route.time[locale]}</p>
                <p className="mt-2 leading-relaxed">{route.plan[locale]}</p>
                <ol className="my-5 list-decimal space-y-3 pl-6">
                  {route.stops.map((stop) => {
                    const place = routePlace(stop.place, locale);
                    return (
                      <li key={stop.place} className="pl-1">
                        <h4 className="font-semibold">
                          {place.path ? <a className={link} href={'/' + locale + place.path}>{place.name}</a> : place.name}
                        </h4>
                        <p className="leading-relaxed">{stop[locale]}</p>
                        <a href={place.map} aria-label={ui.directions + ' · ' + place.name} className={link + ' text-sm'}>{ui.directions}</a>
                      </li>
                    );
                  })}
                </ol>
                <ul className="flex flex-wrap gap-x-5">
                  {route.sources.map((source) => (
                    <li key={source.href}><a className={link + ' text-sm'} href={source.href}>{source.name[locale]}</a></li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-semibold">{ui.practical}</h2>
          <p className="leading-relaxed">{ui.advice}</p>
          <ul className="flex flex-wrap gap-x-5">
            <li><a className={link} href="https://weather.metoffice.gov.uk/forecast/gfh0gw142">{ui.weather}</a></li>
            <li><a className={link} href="https://www.outdooraccess-scotland.scot/">{ui.access}</a></li>
            <li><a className={link} href="https://hmcoastguard.uk/coast-clever">{ui.coastguard}</a></li>
          </ul>
        </section>

        <section id="faq" className="mt-8 scroll-mt-20">
          <h2 className="mb-3 text-2xl font-semibold">{ui.faq}</h2>
          <dl className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
            {ui.questions.map(([question, answer]) => (
              <div key={question} className="py-3">
                <dt className="font-semibold">{question}</dt>
                <dd className="mt-1 leading-relaxed">{answer}</dd>
              </div>
            ))}
          </dl>
          <a className={link} href="https://www.calmac.co.uk/en-gb/route-information/gallanach-kerrera/">
            {locale === 'zh' ? 'CalMac 凯雷拉岛官方渡轮安排' : 'CalMac Gallanach–Kerrera ferry'}
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
