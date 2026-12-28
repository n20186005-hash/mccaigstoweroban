import { nearbyPlaces } from './nearby';
import { ATTRACTION } from '@/lib/site';
import type { Locale } from '@/i18n/routing';

export const travelMapPath = '/oban-travel-map';

type Translation = Record<Locale, string>;
type Stop = { place: string; en: string; zh: string };
type Route = {
  id: string;
  title: Translation;
  time: Translation;
  plan: Translation;
  stops: Stop[];
  sources: { name: Translation; href: string }[];
};

const customPlaces: Record<string, { name: Translation; query: string; path?: string; map?: string }> = {
  tower: {
    name: { en: 'McCaig’s Tower & Battery Hill', zh: '麦凯格塔与炮台山' },
    query: 'McCaig’s Tower & Battery Hill, Oban',
    path: '/mccaigs-tower-walk',
    map: ATTRACTION.mapsUrl,
  },
  'north-pier': {
    name: { en: 'North Pier', zh: '奥本北码头' },
    query: 'Oban North Pier, Oban, Scotland',
  },
  'war-memorial': {
    name: { en: 'Oban War Memorial', zh: '奥本战争纪念碑' },
    query: 'Oban War Memorial, Corran Esplanade, Oban',
  },
};

export function routePlace(slug: string, locale: Locale) {
  const custom = customPlaces[slug];
  const nearby = nearbyPlaces.find((place) => place.slug === slug);
  const name = custom?.name[locale] ?? nearby?.[locale].name;
  const query = custom?.query ?? nearby?.mapQuery;
  const path = custom?.path ?? (nearby && '/nearby/' + nearby.slug);
  if (!name || !query) throw new Error('Unknown travel map stop: ' + slug);

  const params = new URLSearchParams({ api: '1', query, hl: locale === 'zh' ? 'zh-CN' : 'en' });
  return { name, path, map: custom?.map ?? 'https://www.google.com/maps/search/?' + params };
}

export const routes: Route[] = [
  {
    id: 'culture',
    title: { en: 'Culture in Oban town centre', zh: '人文线 · 奥本市中心' },
    time: { en: '2–3 hours on foot', zh: '步行 2–3 小时' },
    plan: {
      en: 'Start on Battery Hill and finish by the harbour. Choose the distillery slot first and walk up the hill in daylight. In cloud or heavy rain, spend more time near the harbour and check which indoor stops are open.',
      zh: '从炮台山下行至港口。先确定酒厂场次，再把塔楼安排在白天。遇低云或大雨可缩短登塔时间，去港口前先查室内景点是否营业。',
    },
    stops: [
      { place: 'tower', en: 'Allow 30–45 min in clear morning light. Access is free. The town-centre approaches are steep and may involve steps.', zh: '晴朗上午预留 30–45 分钟。免费；从市中心上山有陡坡，部分路线有台阶。' },
      { place: 'oban-distillery', en: 'Descend on foot for 10–15 min. Set aside about an hour for the paid classic tour. Advance booking is required and children under eight cannot join.', zh: '下坡步行约 10–15 分钟。付费经典团预留约 1 小时，须提前预约，8 岁以下不能参加。' },
      { place: 'st-johns-cathedral', en: 'Walk about 5 min to George Street. Allow 15–20 min in daylight. See the exterior or visit during published open times, around services.', zh: '步行约 5 分钟抵乔治街。白天留 15–20 分钟，先看外观；入内须看开放安排，避开礼拜。' },
      { place: 'oban-war-peace-museum', en: 'Walk a few minutes towards North Pier. Allow 30–45 min on an open afternoon. Admission is free, with donations welcome. The museum closed for winter on 15 November 2026. Check the operator for reopening.', zh: '朝北码头步行数分钟。开放日下午留 30–45 分钟，免费、可自愿捐助。馆方于 2026 年 11 月 15 日进入冬季闭馆，重开日期看官网。' },
    ],
    sources: [
      { name: { en: 'Distillery tour calendar', zh: '酒厂官方场次' }, href: 'https://www.malts.com/en/experiences/the-classic-oban-distillery-tour' },
      { name: { en: 'Cathedral notices', zh: '主教座堂公告' }, href: 'https://www.stjohnsoban.org.uk/' },
      { name: { en: 'Museum opening', zh: '博物馆开放公告' }, href: 'https://www.obanmuseum.org.uk/' },
    ],
  },
  {
    id: 'woodland',
    title: { en: 'Woodlands north of Oban', zh: '生态线 · 奥本北部林地' },
    time: { en: '4–5 hours by car, including return to Oban', zh: '自驾 4–5 小时，含回奥本' },
    plan: {
      en: 'Follow the A85 and A828 via Benderloch and Barcaldine to the north shore of Loch Creran. The woodland stops need no booking. Use open waymarked trails during forestry work. Glasdrum is about 4 km from the nearest bus stop.',
      zh: '沿 A85、A828 经本德洛赫、巴卡尔丁前往克雷伦湖北岸。林地无需预约，施工时仅走开放的标记步道。格拉斯德拉姆距最近公交站约 4 公里。',
    },
    stops: [
      { place: 'beinn-lora', en: 'Drive around 20–30 min from Oban. Allow 60–90 min in the morning. In poor visibility or strong wind, stay on a shorter open trail below the exposed hill.', zh: '从奥本驾车约 20–30 分钟。上午留 60–90 分钟；低能见度或大风时选低处开放的短步道。' },
      { place: 'sutherlands-grove', en: 'Drive about 10–15 min to the signed car park. Spend 30–60 min around midday on an open trail. Parking is charged; check for path and car park closures.', zh: '驾车约 10–15 分钟到有路标的停车场。近中午安排 30–60 分钟走开放步道；停车收费，先查步道或停车场关闭公告。' },
      { place: 'glasdrum-wood', en: 'Drive approximately 15–25 min via Creagan Bridge and the north shore road. Allow 45–75 min while it is light. The reserve circuit is about 1 km and has steep sections.', zh: '经克里根桥和北岸支路驾车约 15–25 分钟。白天留 45–75 分钟；约 1 公里的环线有陡段。' },
    ],
    sources: [
      { name: { en: 'Beinn Lora access', zh: '贝因洛拉通行公告' }, href: 'https://forestryandland.gov.scot/visit/destinations/beinn-lora/visitor-information' },
      { name: { en: 'Sutherland’s Grove notices', zh: '萨瑟兰林地施工公告' }, href: 'https://forestryandland.gov.scot/visit/destinations/sutherlands-grove/visitor-information' },
      { name: { en: 'Glasdrum reserve map and access', zh: '保护区官图与通行' }, href: 'https://www.nature.scot/enjoying-outdoors/visit-our-nature-reserves/glasdrum-wood-nnr/glasdrum-wood-nnr-visiting-reserve' },
    ],
  },
  {
    id: 'coast',
    title: { en: 'Seafront to Ganavan Sands', zh: '滨海线 · 奥本海滨至加纳文' },
    time: { en: '2–3 hours on foot, with a bus option back', zh: '步行 2–3 小时，可乘公交回程' },
    plan: {
      en: 'Follow the waterfront north. In settled weather there is good light across the bay later in the day. In strong wind or rough seas, turn back at the memorial. Check the 417 return before leaving town; the outdoor stops need no booking.',
      zh: '沿海滨一路北行。天气稳定时，傍晚适合拍海湾；强风或浪高时在纪念碑折返。出发前先查 417 回程，室外停靠点不需预约。',
    },
    stops: [
      { place: 'north-pier', en: 'Start with 10–15 min in the public area overlooking the harbour. Give working areas and vessels space.', zh: '先在可公开通行的区域看港口，留 10–15 分钟，避开作业区及船只通道。' },
      { place: 'st-columbas-cathedral', en: 'Walk 10–15 min along Corran Esplanade. Allow 10–15 min for the exterior in daylight; interior access follows the cathedral schedule.', zh: '沿科兰海滨大道步行约 10–15 分钟。白天留 10–15 分钟看外观；入内看教堂安排。' },
      { place: 'war-memorial', en: 'Continue for about 5–10 min on foot. Stop for around 10 min with a view back towards town.', zh: '继续步行约 5–10 分钟，停留约 10 分钟回望市区。' },
      { place: 'ganavan-sands', en: 'Allow roughly 30–45 min to reach the main beach and another 30–45 min there. Keep to safe shoreline areas; check the bus for your travel date.', zh: '约 30–45 分钟步行到主沙滩，再留 30–45 分钟。选择安全的岸上区域，并按出行日期查车。' },
    ],
    sources: [
      { name: { en: 'Council North Pier information', zh: '市政北码头资料' }, href: 'https://www.argyll-bute.gov.uk/roads-and-travel/marine-services/oban-north-pier' },
      { name: { en: 'Visit Oban beach guide', zh: '旅游局沙滩指南' }, href: 'https://www.oban.org.uk/see-do/family-days-out/ganavan-wee-ganavan-sands/' },
      { name: { en: 'Bus 417 timetable', zh: '417 公交时刻表' }, href: 'https://www.westcoastmotors.co.uk/services/WCMO/417' },
    ],
  },
  {
    id: 'family',
    title: { en: 'Family museums and castles', zh: '亲子线 · 博物馆与城堡' },
    time: { en: '4–5 hours with a taxi or car for the final leg', zh: '4–5 小时，末段自驾或打车' },
    plan: {
      en: 'Use the opening calendars to find a day when the museums and castles align. Dunollie’s latest seasonal notice gives early spring as its reopening window. When the town museum and Dunollie are shut, use the first three seafront stops instead.',
      zh: '按各馆开放日选同一天能走完的日期。邓奥利最新季节公告仅写早春重开。若战争博物馆与邓奥利都关闭，改走滨海线前三站。',
    },
    stops: [
      { place: 'oban-war-peace-museum', en: 'Start on an open morning and allow 30–45 min for harbour and wartime artefacts. Entry is free; check the winter notice.', zh: '开放日上午留 30–45 分钟看港口和战时展品。免费，查询冬季闭馆公告。' },
      { place: 'dunollie-castle', en: 'Walk about 25–35 min north by the seafront. Allow 90–120 min around midday. A paid admission ticket covers the museum, castle and grounds. Use the family trails while the site is open.', zh: '沿海滨北行约 25–35 分钟。中午前后留 90–120 分钟。博物馆、城堡与园地共用付费票，开放时可选亲子步道。' },
      { place: 'dunstaffnage-castle', en: 'Allow 15–25 min by car or taxi to Dunbeg and 60–90 min at the castle. Check the operator’s term-time and winter days and book a timed or family ticket if visiting.', zh: '驾车或打车至邓贝格约 15–25 分钟，城堡留 60–90 分钟。查管理方旺淡季开放日，按需要预约时段或家庭票。' },
    ],
    sources: [
      { name: { en: 'Dunollie seasonal notice', zh: '邓奥利季节公告' }, href: 'https://dunollie.org/' },
      { name: { en: 'Dunollie opening and admissions', zh: '邓奥利开放与门票' }, href: 'https://dunollie.org/plan-your-visit/' },
      { name: { en: 'Historic Scotland castle tickets', zh: '城堡官方票务' }, href: 'https://www.historicenvironment.scot/visit/all/dunstaffnage-castle-and-chapel/plan-your-visit/' },
    ],
  },
  {
    id: 'glen',
    title: { en: 'Kilmartin Glen and Dunadd', zh: '乡野线 · 基尔马丁谷与杜纳德' },
    time: { en: '5–6 hours by car, including return to Oban', zh: '自驾 5–6 小时，含回奥本' },
    plan: {
      en: 'Take the A816 south and put the two hillside stops in daylight. Check the museum’s visitor calendar before committing to the drive. In the winter closure window, use the two outdoor stops and leave earlier for Oban. Services through the village are infrequent.',
      zh: '沿 A816 南下，两处山坡景点都安排在白天。出发前查博物馆到访日历；冬季闭馆期间只走两个户外点，再提早回奥本。经过村庄的公交班次较少。',
    },
    stops: [
      { place: 'carnasserie-castle', en: 'Allow about 45–60 min from Oban by car. Spend 45–60 min on a clear morning. The castle is free, with published opening and last entry; walk uphill from the visitor car park.', zh: '从奥本驾车约 45–60 分钟。天气晴朗的上午留 45–60 分钟。城堡免费，须查看开放与最晚入场时间；从游客停车场步行上坡。' },
      { place: 'kilmartin-museum', en: 'Drive around 5–10 min into Kilmartin. Allow 60–90 min for the paid museum, ideally around lunch. The visitor calendar lists a closure from 21 December 2026 to 31 January 2027.', zh: '驾车约 5–10 分钟进村。午前后留 60–90 分钟参观付费博物馆；馆方到访日历列明 2026 年 12 月 21 日至 2027 年 1 月 31 日闭馆。' },
      { place: 'dunadd', en: 'Continue about 10–15 min by car and allow 45–75 min on the fort walk. Dunadd is free. Follow the signed approach through working farmland and turn back below the summit in poor conditions.', zh: '再驾车约 10–15 分钟，留 45–75 分钟走山堡。免费；按路标经农地进入，湿岩或能见度差时在低处折返。' },
    ],
    sources: [
      { name: { en: 'Carnasserie access and opening', zh: '卡纳萨里开放与通行' }, href: 'https://www.historicenvironment.scot/visit/all/carnasserie-castle/plan-your-visit/' },
      { name: { en: 'Museum dates and tickets', zh: '博物馆日历和票务' }, href: 'https://www.kilmartin.org/visit-us' },
      { name: { en: 'Dunadd site information', zh: '杜纳德官图及通行' }, href: 'https://www.historicenvironment.scot/visit/all/kilmartin-glen-dunadd-fort/plan-your-visit/' },
    ],
  },
];
