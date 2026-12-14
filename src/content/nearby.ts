import records from './nearby.json';

export type NearbyPlace = {
  slug: string;
  companion: string;
  mapQuery: string;
  source: string;
  managementSource?: string;
  image?: string;
  imageSource?: string;
  en: PlaceCopy;
  zh: PlaceCopy;
};

type PlaceCopy = {
  name: string;
  activity: string;
  experience: string;
  duration: string;
  bestTime: string;
  choice: string;
  region: string;
  address: string;
  manager: string;
  intro: string;
  arrival: string;
  visit: string;
  photoTip: string;
  access: string;
  management: string;
  history: string;
  tagline: string;
  type: string;
  highlight: string;
  finish: string;
  onsite: string;
  pairing: string;
  practicalQuestion: string;
  practicalAnswer: string;
  hours: string;
  price: string;
  notice: string;
  stay: string;
  features: string;
  walk: string;
  faqQuestion: string;
  faqAnswer: string;
};

export const nearbyPlaces: NearbyPlace[] = records;
export const nearbyUi = {
  en: {
    title: 'Explore Oban and nearby attractions',
    description: 'Find castles, museums, shoreline walks and island trips from Oban. Choose a place for arrival directions, visitor information and a map.',
    all: 'See all nearby attractions',
    about: (name: string) => `About ${name}`,
    explore: 'Explore the site',
    tips: 'Planning your visit',
    highlights: 'Highlights',
    hours: 'Opening hours',
    price: 'Tickets and fees',
    notice: 'Before you go',
    stay: 'Where to stay',
    history: 'History and setting',
    core: 'What to experience',
    onsite: 'What to look for on site',
    pairing: 'How to fit it into your day',
    noticeQuestion: 'What should I prepare before heading out?',
    stayQuestion: 'Where is a convenient place to stay?',
    features: 'Discover the site',
    facts: 'Visitor information',
    place: 'Location',
    type: 'Attraction type',
    region: 'Area',
    managed: 'Site operator',
    admission: 'Opening and admission',
    seeOperator: 'Visitor information',
    transport: 'Getting there',
    walk: 'Suggested visit',
    photos: 'Photo spot',
    imageSource: 'Photograph details',
    map: (name: string) => `Find ${name} on Google Maps`,
    mapHeading: 'Address and map',
    reviews: 'Visitor reviews',
    seeReviews: 'See ratings and visitor reviews on Google Maps',
    faq: 'Frequently asked questions',
    questions: ['Where should I start?', 'What should I see first?', 'Where is a good photo spot?', 'Where can I check current access or admission?', 'How should I organise the walk?'],
    related: 'More places in this area',
  },
  zh: {
    title: '探索奥本及周边景点',
    description: '从奥本出发，探访城堡、博物馆、海岸步道和离岛。点开景点即可查看到达路线、游览安排与地图。',
    all: '查看全部周边景点',
    about: (name: string) => `关于${name}`,
    explore: '探索景点',
    tips: '游览建议',
    highlights: '景区特色',
    hours: '开放时间',
    price: '门票与费用',
    notice: '游览须知',
    stay: '住宿建议',
    history: '历史与地点背景',
    core: '核心体验',
    onsite: '到场后怎么看',
    pairing: '当天怎么串游',
    noticeQuestion: '出发前需要准备什么？',
    stayQuestion: '这次行程住哪里方便？',
    features: '发现魅力',
    facts: '基础信息',
    place: '地点',
    type: '景点类型',
    region: '所在区域',
    managed: '管理主体',
    admission: '开放时间与费用',
    seeOperator: '查看游览信息',
    transport: '交通方式',
    walk: '游览路线',
    photos: '拍照机位',
    imageSource: '照片详情',
    map: (name: string) => `在 Google 地图打开${name}`,
    mapHeading: '地址与地图',
    reviews: '游客评价',
    seeReviews: '在 Google 地图查看评分及游客评价',
    faq: '常见问题',
    questions: ['从哪里开始走？', '到达后先看什么？', '在哪里拍照合适？', '到哪里查询开放或门票安排？', '步行顺序怎么安排？'],
    related: '同一区域的其他景点',
  },
};
