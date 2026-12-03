import type { Locale, TopicSlug } from '@/i18n/routing';

export type TopicSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type TopicFaq = { q: string; a: string };

export type TopicContent = {
  slug: TopicSlug;
  /** Used for internal links and nav labels. */
  navTitle: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  standfirst: string;
  updated: string;
  quickFacts: { label: string; value: string }[];
  sections: TopicSection[];
  faq: TopicFaq[];
};

/** Shared UI strings for the topic pages (kept next to the content on purpose). */
export const topicUi: Record<
  Locale,
  {
    backToHome: string;
    home: string;
    quickFacts: string;
    updated: string;
    sources: string;
    faq: string;
    moreInSeries: string;
    readGuide: string;
    learnMore: string;
    viewOnMap: string;
  }
> = {
  en: {
    backToHome: 'Back to the McCaig’s Tower guide',
    home: 'Visitor guide',
    quickFacts: 'At a glance',
    updated: 'Details checked',
    sources: 'Sources and official information',
    faq: 'Frequently asked questions',
    moreInSeries: 'More Oban guides',
    readGuide: 'Read the guide',
    learnMore: 'Learn more',
    viewOnMap: 'Open in Google Maps',
  },
  zh: {
    backToHome: '返回麦凯格塔游览指南',
    home: '游览指南',
    quickFacts: '重点速览',
    updated: '资料核实时间',
    sources: '资料来源与官方信息',
    faq: '常见问题',
    moreInSeries: '更多奥本指南',
    readGuide: '阅读指南',
    learnMore: '了解更多',
    viewOnMap: '在 Google 地图打开',
  },
};

const enTopics: Record<TopicSlug, TopicContent> = {
  'things-to-do-in-oban': {
    slug: 'things-to-do-in-oban',
    navTitle: 'Things to do in Oban',
    metaTitle: 'Things to Do in Oban: Top Attractions & Day Trips',
    metaDescription:
      'The best things to do in Oban, Scotland: McCaig’s Tower, Oban Distillery, Dunollie and Dunstaffnage castles, Ganavan beach, boat trips and island day trips — with practical tips for each.',
    h1: 'Things to Do in Oban, Scotland',
    standfirst:
      'Oban sits on the Firth of Lorn with ferries from the harbour to Mull and Lismore. For Iona, cross Mull to Fionnphort. The Kerrera ferry leaves from Gallanach, south of town. Most visitors use it either as a base for the islands or as a stop on the road to the Highlands — and it is small enough to cover the highlights in one or two days.',
    updated: 'October 2026',
    quickFacts: [
      { label: 'Where', value: 'Oban, Argyll and Bute, on Scotland’s west coast' },
      { label: 'Known as', value: 'The Gateway to the Isles / Scotland’s seafood town' },
      { label: 'Typical visit', value: '1–2 days, longer if you take island trips' },
      { label: 'Getting around', value: 'Most sights are walkable; buses and tours cover the rest' },
    ],
    sections: [
      {
        id: 'mccaigs-tower',
        title: '1. McCaig’s Tower & Battery Hill — start with the view',
        paragraphs: [
          'The granite folly on Battery Hill is the reason most people looking down at Oban end up climbing above it. It is free, open at any hour, and the arches frame the bay, Kerrera, Lismore and (on a clear day) the hills of Mull.',
          'Give it 30–45 minutes including the walk up. It is the best orientation point in town: from the top you can see where the ferry terminal, the distillery and the Ganavan coast path all sit before you decide the rest of your day.',
        ],
        bullets: [
          'Entry: free, no ticket, open access at all times',
          'Walk from the seafront: roughly 10–20 minutes, steep in places',
          'Best light: late afternoon and sunset, or early morning for an empty viewpoint',
        ],
      },
      {
        id: 'distillery',
        title: '2. Oban Distillery',
        paragraphs: [
          'Oban Distillery has been producing whisky in the town since 1794, older than the town itself as a resort, and its visitor centre sits a few minutes from the seafront. Tours run through the working distillery and end with a tasting.',
          'Tours are timed and sell out in summer, so reserve ahead. Check the distillery’s own site for current tour times, prices and minimum ages before travelling.',
        ],
      },
      {
        id: 'castles',
        title: '3. Castles close to town: Dunollie, Dunstaffnage and Gylen',
        paragraphs: [
          'Within a short hop of Oban there are three very different castles. Dunollie Castle, on the low headland at the north end of the bay, is the ruined seat of the MacDougalls and is reached on foot along the Ganavan road or by a short drive.',
          'Dunstaffnage Castle, a few miles north-east, is a Historic Environment Scotland site cared for on behalf of the nation. Across the water on Kerrera, Gylen Castle is a classic Kerrera walk: take the passenger ferry from Gallanach and follow the island track.',
        ],
        bullets: [
          'Dunollie Museum, Castle & Grounds — ruins, museum and grounds above Ganavan',
          'Dunstaffnage Castle & Chapel — operated by Historic Environment Scotland; check opening days',
          'Gylen Castle, Kerrera — ferry plus a walk of a few kilometres each way',
        ],
      },
      {
        id: 'islands',
        title: '4. Boat trips and island days: Mull, Iona, Staffa, Kerrera, Lismore',
        paragraphs: [
          'Oban is the mainland gateway for the Inner Hebrides. CalMac ferries sail from the harbour to Craignure on Mull, and from there you can continue to Iona. Wildlife and day cruises also leave from the harbour and North Pier, with sailings to Fingal’s Cave on Staffa and the Treshnish Isles on a seasonal basis.',
          'If you only have half a day, the Kerrera ferry from Gallanach gives you the Gylen Castle walk and a view back over Oban Bay. Always check the operator’s timetable on the day — west-coast sailings are weather dependent.',
        ],
      },
      {
        id: 'shoreline',
        title: '5. The seafront, harbour and Ganavan coast',
        paragraphs: [
          'The Esplanade, North Pier and harbour front are worth an hour on their own: fishing boats, the ferry terminal, takeaway seafood stalls and a viewpoint back up at Battery Hill. For a longer stretch of legs, follow the coast road and path out towards Ganavan Sands, the sandy bay about two miles north.',
        ],
      },
      {
        id: 'further',
        title: '6. Further afield from Oban',
        paragraphs: [
          'Oban makes a good base for day trips in several directions: south towards Kilmartin Glen and its prehistoric monuments, east towards Loch Awe and Kilchurn Castle, or north-east towards Glencoe and Fort William.',
        ],
        bullets: [
          'Kilmartin Glen — standing stones, cairns and rock art, roughly an hour south',
          'Loch Awe & Kilchurn Castle — lochside drives and a ruined Campbell castle',
          'Glencoe and Fort William — about 1.5 hours by road for big-mountain scenery',
        ],
      },
      {
        id: 'rainy',
        title: '7. Wet-weather and winter alternatives',
        paragraphs: [
          'This is the west coast, so build in a covered option. Indoor-friendly stops around Oban include the Oban War & Peace Museum, the distillery visitor centre, and the Scottish Sea Life Sanctuary near Barcaldine on the road towards Loch Creran. Confirm seasonal opening before you set off.',
        ],
      },
      {
        id: 'itinerary',
        title: '8. A simple one-day Oban itinerary',
        paragraphs: [
          'This sequence works well for a first visit without a car.',
        ],
        bullets: [
          'Morning — walk up to McCaig’s Tower for orientation, coffee back in town',
          'Late morning — Oban Distillery tour (pre-booked) or the War & Peace Museum in bad weather',
          'Lunch — seafood on or near the seafront',
          'Afternoon — Dunollie Castle and the coast path towards Ganavan, or a boat trip if the swell suits',
          'Evening — back up Battery Hill for the sunset over Kerrera and Mull, or a harbour-front dinner',
        ],
      },
    ],
    faq: [
      {
        q: 'Is one day enough in Oban?',
        a: 'Yes for the town itself. One full day comfortably covers McCaig’s Tower, the seafront, Dunollie Castle and either the distillery or a short boat trip. Add a second day if you are taking a ferry to Mull, Iona or Staffa.',
      },
      {
        q: 'What is Oban best known for?',
        a: 'Oban is known as the Gateway to the Isles for its ferry links to Mull, Coll, Tiree, Barra and the Outer Hebrides, for its seafood, and for its single malt whisky distilled in the town since 1794.',
      },
      {
        q: 'What are the best free things to do in Oban?',
        a: 'McCaig’s Tower and Battery Hill, the walk out to Ganavan Sands, the Esplanade and North Pier, browsing the harbour and the shell of Dunollie Castle are all free or donation-based.',
      },
      {
        q: 'Can you visit Oban without a car?',
        a: 'Yes. Oban is on the West Highland railway line from Glasgow and is served by Scottish Citylink coaches. Most town sights are walkable, and the ferries leave from the harbour beside the station.',
      },
      {
        q: 'Is Oban worth visiting in winter?',
        a: 'Winter brings quieter streets, lower accommodation rates and good storm-watching, but shorter days and some attractions running reduced hours or closing. Check individual operators before travelling.',
      },
    ],
  },
  'mccaigs-tower-walk': {
    slug: 'mccaigs-tower-walk',
    navTitle: 'McCaig’s Tower walk',
    metaTitle: 'McCaig’s Tower Walk: Route, Steps & Walking Time',
    metaDescription:
      'How to walk up to McCaig’s Tower in Oban: the seafront route, the gentler Duncraggan Road approach, the Jacob’s Ladder steps, gradients, times, footwear and accessibility notes.',
    h1: 'Walking Up to McCaig’s Tower in Oban',
    standfirst:
      'The tower stands about 60–70 metres above the harbour. There is no gate, no ticket and no official trailhead — just a handful of lanes, stepped paths and roads that climb Battery Hill from different sides of town.',
    updated: 'October 2026',
    quickFacts: [
      { label: 'From the seafront', value: 'About 10–20 minutes uphill' },
      { label: 'Ascent', value: 'Roughly 60–70 m above the harbour' },
      { label: 'From Oban station', value: 'Around 20 minutes on foot' },
      { label: 'Surface', value: 'Pavement, lanes and stepped sections — slippery when wet' },
    ],
    sections: [
      {
        id: 'how-long',
        title: 'How long does the walk to McCaig’s Tower take?',
        paragraphs: [
          'From the seafront or Argyll Square most walkers take 10–20 minutes to reach the arches, depending on where they start, how steeply they climb and how often they stop to look back. From Oban railway station and the ferry terminal, allow around 20 minutes.',
          'If you take the gentler Duncraggan Road approach the distance is longer but the gradient is steadier, which usually works out about the same in time.',
        ],
      },
      {
        id: 'route-seafront',
        title: 'Route 1: up from the seafront (the direct way)',
        paragraphs: [
          'The most obvious route starts in the town centre and climbs towards Battery Hill on lanes and stepped shortcuts, following the signs to the tower. This is the shortest line uphill and the steepest.',
        ],
        bullets: [
          'Start near Argyll Square, the Esplanade or the North Pier end of town',
          'Head uphill on the lanes signed towards Battery Hill and McCaig’s Tower',
          'The last stretch runs through open hillside into the trees and up to the arches',
        ],
      },
      {
        id: 'route-duncraggan',
        title: 'Route 2: Duncraggan Road (the gentler approach)',
        paragraphs: [
          'South of the centre, Duncraggan Road climbs steadily through a residential area towards the tower. There is no pavement along every part of it, so keep to the side facing oncoming traffic and stay aware of cars on the bends.',
          'This is the route most drivers follow and the easiest option if you have wheeled luggage or a buggy in dry weather.',
        ],
      },
      {
        id: 'jacobs-ladder',
        title: 'Jacob’s Ladder and the other stepped shortcuts',
        paragraphs: [
          'Several of the direct lines up the hill are stepped rather than ramped — the steepest of these is the local stairway commonly referred to as Jacob’s Ladder. It saves distance, not effort: expect a hard, sustained climb and handrails only on some sections.',
          'Coming down, these steps are harder on the knees than the roads are, so many people walk up the steps and return by Duncraggan Road.',
        ],
      },
      {
        id: 'conditions',
        title: 'What to wear and when to walk it',
        paragraphs: [
          'This is a short but genuinely steep climb in an exposed position. Normal trainers or walking shoes are usually fine in dry weather; anything with a wet grip is better after rain, when the stone steps become slick.',
        ],
        bullets: [
          'Wear shoes with grip — the stone and the steep sections are slick after rain',
          'Bring a layer: the viewpoint is windier than the seafront, even in summer',
          'Parts of the approach are lit, but take a torch for a winter sunset return',
          'Allow extra time if you plan to stay for the sunset and descend in the dark',
        ],
      },
      {
        id: 'accessibility',
        title: 'Accessibility notes',
        paragraphs: [
          'There is no step-free route all the way into the tower itself. Duncraggan Road gives the steadiest ascent and there is limited on-street parking near the top, but the final approach and the surface inside the monument are uneven.',
          'Visitors with limited mobility often find that Pulpit Hill, the other viewpoint above Oban reached by road, offers a similar outlook with less walking. Always check current local information before relying on a specific facility.',
        ],
      },
      {
        id: 'extend',
        title: 'Extending the walk',
        paragraphs: [
          'Once you are on top of Battery Hill it is easy to keep going. Pulpit Hill gives a second viewpoint alongside the tower, and heading back down towards Dunollie puts you on the coast road to Ganavan Sands — about another two miles each way.',
        ],
      },
    ],
    faq: [
      {
        q: 'How steep is the walk up to McCaig’s Tower?',
        a: 'It is a short but firm climb of roughly 60–70 metres from the harbour. The stepped shortcuts are steepest; the Duncraggan Road approach is longer with a steadier gradient. Expect breathless rather than difficult.',
      },
      {
        q: 'Is there a shortcut to McCaig’s Tower?',
        a: 'Yes — the stepped shortcuts from the centre of Oban, sometimes referred to locally as Jacob’s Ladder, are the quickest way up. They are steep and can be slippery, so use them if you are steady on your feet and walk down by the road instead.',
      },
      {
        q: 'Can you drive to McCaig’s Tower instead of walking?',
        a: 'You can drive up Duncraggan Road, where limited on-street parking sits near the top, but the spaces are few and the road is narrow in places. Many visitors park in the town centre and walk.',
      },
      {
        q: 'Is the path suitable for pushchairs or wheelchairs?',
        a: 'Only partly. Duncraggan Road has no continuous pavement, and the paths into the site are uneven with steps in places, so a step-free visit cannot be guaranteed. Pulpit Hill reached by car is often an easier viewpoint.',
      },
      {
        q: 'How much time should I allow for the visit?',
        a: 'Around 45 minutes in total if you start in the town centre — about 15 minutes up, 15–20 minutes at the arches and viewpoint, and 10 minutes back down.',
      },
    ],
  },
  'mccaigs-tower-history': {
    slug: 'mccaigs-tower-history',
    navTitle: 'McCaig’s Tower history',
    metaTitle: 'McCaig’s Tower History: Oban’s Own Colosseum',
    metaDescription:
      'Why Oban has its own version of the Colosseum: banker John Stuart McCaig, construction from 1897 to 1902, why the tower was never finished, its Category B listing and what you see there today.',
    h1: 'The History of McCaig’s Tower — Oban’s Colosseum',
    standfirst:
      'A banker’s memorial, a jobs scheme for Out-of-season stonemasons and an unfinished dream: the granite walls above Oban Bay have several stories behind them, and most visitors only hear one.',
    updated: 'October 2026',
    quickFacts: [
      { label: 'Built', value: '1897–1902' },
      { label: 'Commissioned by', value: 'Banker and philanthropist John Stuart McCaig' },
      { label: 'Status', value: 'Category B listed building' },
      { label: 'Also called', value: 'McCaig’s Folly, the Colosseum of Oban' },
    ],
    sections: [
      {
        id: 'who',
        title: 'Who was John Stuart McCaig?',
        paragraphs: [
          'John Stuart McCaig was a wealthy Oban banker and philanthropist with a taste for grand gestures. He funded the Bealach water scheme that still serves the town, and he wanted something permanent left on the hill above the bay.',
          'Records from the period describe two aims: to keep local stonemasons in work through the quiet winter months, and to create a family memorial that visitors would remember Oban by.',
        ],
      },
      {
        id: 'why-colosseum',
        title: 'Why is it compared to the Colosseum?',
        paragraphs: [
          'The design McCaig chose for his monument deliberately borrowed the language of a Roman amphitheatre: a ring of arched openings in more than one tier, built from local granite and intended to be seen in silhouette against the sky.',
          'That resemblance is why the structure became known locally and popularly as the Colosseum of Oban, and why “oban colosseum” has become one of the most searched ways of finding it.',
        ],
      },
      {
        id: 'differences',
        title: 'What it is not: the Oban Colosseum vs the Roman Colosseum',
        paragraphs: [
          'The comparison is about the shape, nothing else. Rome’s Flavian Amphitheatre, completed around AD 80, was a working arena with a hypogeum beneath the floor, tiered seating for tens of thousands and gladiatorial games and spectacle.',
          'McCaig’s Tower is a 19th-century folly: a decorative, non-functional shell of masonry with no arena, no seating tiers and no events. Its arches exist to frame the view rather than to hold a crowd. Calling it the Colosseum of Oban is a nickname that stuck — not a claim about spectacle.',
        ],
        bullets: [
          'Rome: functional amphitheatre, completed AD 80, held tens of thousands of spectators',
          'Oban: granite folly begun 1897, never enclosed, built as a memorial and viewpoint',
          'Shared feature: tiered arcaded walls that read as a stone “bowl” from outside',
        ],
      },
      {
        id: 'unfinished',
        title: 'Why was it never finished?',
        paragraphs: [
          'Work started in 1897 and stopped soon after McCaig died in 1902. Only the outer walls and their arches were ever completed. The central space was meant to hold a museum and art gallery with statues of the McCaig family; none of that was built.',
          'Accounts differ over exactly why — the cost of the scheme, disputes over the estate and conditions attached to the money are all cited — so it is safest to say that the money and the momentum both ran out with him.',
        ],
      },
      {
        id: 'since',
        title: 'From ambition to open hillside',
        paragraphs: [
          'Today the interior is laid out as open public ground with seating and planting, free to enter at any reasonable hour. The structure is a Category B listed building, meaning it is protected for its regional and national importance, and the site is looked after locally.',
          'Listed status does not mean frozen: conservation work aims to keep the granite and mortar sound while accepting that it will always be an unfinished building.',
        ],
      },
      {
        id: 'reading-it',
        title: 'How to read the structure on your visit',
        paragraphs: [
          'Once inside, walk the full circuit of arches — the widened opening frames Oban Bay and the ferry routes below, and the differences between individual arches reveal how the stonework was repaired over time. Information panels on site give the local account of the build.',
        ],
      },
      {
        id: 'timeline',
        title: 'Timeline',
        paragraphs: ['A short summary of what is recorded about the site.'],
        bullets: [
          '1897 — construction begins for John Stuart McCaig',
          '1902 — McCaig dies before the scheme is complete',
          'Early 20th century — work stops; the planned museum, gallery and family statues are never built',
          'Later 20th century — the site is cared for as open public amenity ground',
          'Today — a Category B listed building and free-access viewpoint over Oban Bay',
        ],
      },
    ],
    faq: [
      {
        q: 'Why is McCaig’s Tower called the Colosseum of Oban?',
        a: 'Because its tiered arched granite walls deliberately echo a Roman amphitheatre. The nickname stuck even though the building has no arena, no seating and never hosted crowds — it is a 19th-century folly, not a working amphitheatre.',
      },
      {
        q: 'Is McCaig’s Tower actually Roman?',
        a: 'No. It was begun in 1897 by Oban banker John Stuart McCaig and is a Victorian folly inspired by Roman design ideas, more than 1,800 years later than the Colosseum in Rome.',
      },
      {
        q: 'Why is it also called McCaig’s Folly?',
        a: 'Because it was never finished and never served the purpose it was designed for. “Folly” is the traditional word for a decorative building that serves no practical function.',
      },
      {
        q: 'Who looks after McCaig’s Tower today?',
        a: 'The site is held as public amenity ground and maintained locally, and it is protected as a Category B listed building. Check Argyll and Bute Council and Historic Environment Scotland for current management detail.',
      },
      {
        q: 'Can you go inside the tower?',
        a: 'Yes — the central area is open to the public as a garden and viewpoint with no entry ticket. There is no interior floor levels or roof: what you walk into is the open space inside the walls.',
      },
      {
        q: 'Is McCaig’s Tower a listed building?',
        a: 'Yes, it is recorded as a Category B listed building, which covers structures of regional or more than local importance. You can look up the record on the Historic Environment Scotland portal.',
      },
    ],
  },
  'mccaigs-tower-parking': {
    slug: 'mccaigs-tower-parking',
    navTitle: 'Parking at McCaig’s Tower',
    metaTitle: 'McCaig’s Tower Parking: Where to Leave the Car',
    metaDescription:
      'Parking for McCaig’s Tower in Oban: Duncraggan Road on-street parking near the top, town centre and seafront car parks, coach and Blue Badge notes, and how to combine driving with the walk up Battery Hill.',
    h1: 'Parking at McCaig’s Tower in Oban',
    standfirst:
      'The tower sits at the top of a narrow residential road with only a handful of spaces. Where you leave the car decides how steep your walk up will be.',
    updated: 'October 2026',
    quickFacts: [
      { label: 'Parking at the top', value: 'A few on-street spaces on Duncraggan Road' },
      { label: 'Charges', value: 'Check signage — most town car parks charge by day' },
      { label: 'Toilets at the site', value: 'None — nearest facilities are in the town centre' },
      { label: 'Entry', value: 'Free; there is no ticket desk or gate' },
    ],
    sections: [
      {
        id: 'on-hill',
        title: 'Can you park next to McCaig’s Tower?',
        paragraphs: [
          'There is a small amount of on-street parking on Duncraggan Road close to the tower, but supply is very limited and cannot be relied on in summer or at weekends. These are ordinary residential streets: never block a driveway, a gate or a passing place.',
          'The road itself is narrow with tight bends in places, so expect to meet vehicles coming the other way and take the corners slowly.',
        ],
      },
      {
        id: 'in-town',
        title: 'Town centre and seafront car parks',
        paragraphs: [
          'Most visitors park in Oban itself — along the Esplanade and seafront, or in the town’s pay-and-display car parks — and walk the remaining 10–20 minutes uphill. Machines and charges vary by season and are set by Argyll and Bute Council, so check the signage on arrival.',
          'Parking in town also puts you beside the cafés, public toilets and shops, which do not exist on the hill above.',
        ],
      },
      {
        id: 'blue-badge',
        title: 'Blue Badge and step-free access',
        paragraphs: [
          'Blue Badge holders can use the limited spaces on Duncraggan Road when they are free, but availability is not guaranteed at any season. Charging and time limits at council car parks follow local rules — always read the bay signage.',
          'The final approach into the monument is uneven, so a fully step-free visit cannot be guaranteed even from the upper parking. Pulpit Hill, reached by road, is often the easier viewpoint.',
        ],
      },
      {
        id: 'coaches',
        title: 'Coaches, motorhomes and overnight stays',
        paragraphs: [
          'There is no coach park at the tower. Coaches generally set down and pick up in the town centre, not on Duncraggan Road. Large vehicles and motorhomes should follow the town’s signposted parking rather than attempting the residential streets on the hill.',
          'Overnight sleeping and wild camping have their own rules locally — check current guidance from Argyll and Bute Council or use a designated campsite with facilities.',
        ],
      },
      {
        id: 'plan',
        title: 'A simple plan for drivers',
        paragraphs: ['The route below keeps the driving easy and still gives you the view.'],
        bullets: [
          'Park in a signed town centre or seafront car park and pay for enough time to include the walk',
          'Walk up via Duncraggan Road for the steadier gradient, roughly 15 minutes',
          'Spend 20–30 minutes at the arches and viewpoint',
          'Descend the stepped shortcuts towards the seafront for the fastest way back down',
          'If you drive to the top and the spaces are full, drop off passengers and park back in town',
        ],
      },
      {
        id: 'facilities',
        title: 'What is — and is not — up there',
        paragraphs: [
          'There are no toilets, cafés, bins or visitor centre at McCaig’s Tower; it is open hillside with an unfinished granite shell. A few benches and an information panel or two are usually the only facilities. Everything else is a walk back down into Oban.',
          'Take litter away with you, and expect the wind at the top to be stronger than it was in the town centre.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is there free parking at McCaig’s Tower?',
        a: 'Sometimes: there are a few unrestricted spaces on Duncraggan Road and nearby residential streets, but they fill quickly and access to neighbouring properties must be kept clear. Otherwise Oban’s town car parks generally charge during the day.',
      },
      {
        q: 'Can I drive all the way to McCaig’s Tower?',
        a: 'Yes via Duncraggan Road, where limited on-street parking sits near the top. The road is narrow and residential, so drive slowly and do not block driveways.',
      },
      {
        q: 'How far is it from the nearest parking to the tower?',
        a: 'If you get a space on Duncraggan Road the walk is only a couple of minutes on an uneven surface. If you park in the town centre it is roughly 10–20 minutes uphill.',
      },
      {
        q: 'Are there toilets at McCaig’s Tower?',
        a: 'No. There are no toilets, shops or cafés at the site. Public toilets, cafés and shops are in Oban town centre, a short walk downhill.',
      },
      {
        q: 'Do coaches stop at McCaig’s Tower?',
        a: 'Coaches normally set down in the town centre because the roads on Battery Hill are unsuitable for large vehicles. Passengers then walk up as above.',
      },
    ],
  },
};

const zhTopics: Record<TopicSlug, TopicContent> = {
  'things-to-do-in-oban': {
    slug: 'things-to-do-in-oban',
    navTitle: '奥本必做的事',
    metaTitle: '奥本必做攻略：景点、一日游与实用建议',
    metaDescription:
      '苏格兰奥本（Oban）必做的事一次整理：麦凯格塔、奥本酒厂、杜诺利与邓斯塔夫纳奇城堡、加纳文海滩、游船跳岛，附各景点实用提示。',
    h1: '苏格兰奥本（Oban）必做的事',
    standfirst:
      '奥本位于洛恩湾（Firth of Lorn）畔，港口有渡轮通往马尔岛和利斯莫尔岛。前往爱奥那岛需横穿马尔岛，在芬福特换船；前往凯雷拉岛则从镇南的加拉纳赫渡口上船。多数旅客会把它当作跳岛基地或高地的中途站，而这座小镇本身用一到两天就能看完重点。',
    updated: '2026年10月',
    quickFacts: [
      { label: '位置', value: '苏格兰西海岸，阿盖尔-比特郡奥本' },
      { label: '称号', value: '「群岛之门」／苏格兰海鲜小镇' },
      { label: '建议停留', value: '1–2 天；若要跳岛可再延长' },
      { label: '交通方式', value: '镇内主要景点可步行，较远处有巴士与当地一日游' },
    ],
    sections: [
      {
        id: 'mccaigs-tower',
        title: '1. 麦凯格塔与巴特里山：先上高处看全景',
        paragraphs: [
          '巴特里山上的花岗岩建筑，正是多数人俯瞰奥本时会想爬上去的原因。景点免费、全天开放，拱门像画框一样框住奥本湾、凯雷拉岛、利斯莫尔岛，天气好时还能望见马尔岛的山峦。',
          '连登山时间建议留 30–45 分钟。这里是全城最好的「导航起点」：站在高处就能看清楚码头、酒厂与往加纳文的海岸步道分别位于哪个方向，再决定接下来怎么走。',
        ],
        bullets: [
          '门票：免费，不需购票，全天开放',
          '从海滨步行：约 10–20 分钟，部分路段较陡',
          '最佳光线：傍晚日落，或清晨避开人潮',
        ],
      },
      {
        id: 'distillery',
        title: '2. 奥本酒厂（Oban Distillery）',
        paragraphs: [
          '奥本酒厂自 1794 年起在镇上酿制威士忌，比这座滨海度假小镇的发展还早，游客中心距海滨步道几分钟路程。参观行程会走进仍在运作的厂区，最后以品饮作结。',
          '导览团有固定场次，夏季容易额满，建议事先预约。出发前请上官网确认目前的场次、票价与年龄限制。',
        ],
      },
      {
        id: 'castles',
        title: '3. 近郊三城堡：杜诺利、邓斯塔夫纳奇与基伦',
        paragraphs: [
          '奥本近郊就有三座风格各异的城堡。杜诺利城堡位于贝湾北端的小岬角上，是麦杜格尔家族的废墟城堡，可沿加纳文公路步行或短程车程抵达。',
          '东北方数公里的邓斯塔夫纳奇城堡由苏格兰历史环境局管理；而隔海凯雷拉岛上的基伦城堡，则是从加拉纳克搭乘客渡轮再走岛上路径的经典行程。',
        ],
        bullets: [
          '杜诺利城堡博物馆与园区：加纳文上方的废墟、博物馆与庭园',
          '邓斯塔夫纳奇城堡与礼拜堂：苏格兰历史环境局管理，请查確認开放日',
          '凯雷拉岛基伦城堡：渡轮加单程数公里的步行',
        ],
      },
      {
        id: 'islands',
        title: '4. 跳岛与游船：马尔岛、爱奥那、斯塔法、凯雷拉、利斯莫尔',
        paragraphs: [
          '奥本是进入内赫布里底群岛的门户。CalMac 渡轮从港口驶往马尔岛的克雷格纽尔，再转往爱奥那岛；港口与北堤也有季节性野生动物巡航，前往斯塔法岛的芬格尔洞与特雷什尼什群岛。',
          '若只有半天，可搭加拉纳克的渡轮到凯雷拉岛，走基伦城堡步道并回望奥本湾。请务必当天查询船班，西海岸船程受天气影响很大。',
        ],
      },
      {
        id: 'shoreline',
        title: '5. 海滨、港口与加纳文海岸',
        paragraphs: [
          '滨海大道、北堤与港区本身就值得留一小时：渔船、渡轮码头、海鲜外带摊，还能回头仰望巴特里山。想走远一点，可沿滨海公路与步道往北约三公里到加纳文沙滩（Ganavan Sands）。',
        ],
      },
      {
        id: 'further',
        title: '6. 再远一点：从奥本出发的行程',
        paragraphs: [
          '以奥本为基地可以往几个方向延伸：往南到基尔马丁谷的史前遗迹，往东到洛赫奥湖与基尔丘恩城堡，或往东北到格伦科与威廉堡。',
        ],
        bullets: [
          '基尔马丁谷：立石、石冢与岩画，往南约一小时',
          '洛赫奥湖与基尔丘恩城堡：湖畔公路与坎贝尔家族废墟城堡',
          '格伦科与威廉堡：车程约 1.5 小时，看高山地形',
        ],
      },
      {
        id: 'rainy',
        title: '7. 雨天与冬季的替代行程',
        paragraphs: [
          '西海岸多雨，务必安排备援。奥本附近的室内／半室内选项包括奥本战争与和平博物馆、酒厂游客中心，以及位于巴卡尔丁、靠近洛赫克雷伦的苏格兰海洋生物保育中心。出发前请先确认季节性开放时间。',
        ],
      },
      {
        id: 'itinerary',
        title: '8. 奥本一日行程范例',
        paragraphs: ['以下路线适合第一次造访、不开车的旅客。'],
        bullets: [
          '上午：登麦凯格塔认识方位，回镇上喝咖啡',
          '近午：参观奥本酒厂（需预约），雨天改往战争与和平博物馆',
          '午餐：海滨的海鲜餐厅或外带海鲜',
          '下午：杜诺利城堡与往加纳文的海岸步道，风浪适合则改搭游船',
          '傍晚：回巴特里山看凯雷拉与马尔岛方向的日落，或到港区用晚餐',
        ],
      },
    ],
    faq: [
      {
        q: '奥本玩一天够吗？',
        a: '镇区来说够。一天可以走完麦凯格塔、海滨、杜诺利城堡，再加上酒厂或一次短程游船。若要搭渡轮去马尔岛、爱奥那岛或斯塔法岛，建议多留一天。',
      },
      {
        q: '奥本最有名的是什么？',
        a: '奥本被称为「群岛之门」，因为有渡轮前往马尔岛、科尔岛、泰里岛及外赫布里底群岛；此外也以海鲜闻名，以及自 1794 年起在镇上酿造的单一麦芽威士忌。',
      },
      {
        q: '奥本有哪些免费的活动？',
        a: '麦凯格塔与巴特里山、走到加纳文沙滩、滨海大道与北堤、逛港区，以及杜诺利城堡的废墟，多半免费或采自由捐献。',
      },
      {
        q: '没有车子能玩奥本吗？',
        a: '可以。奥本位于格拉斯哥出发的西高地铁路线上，也有 Scottish Citylink 长途巴士。镇内多数景点步行可达，渡轮码头就在火车站旁。',
      },
      {
        q: '冬天值得来奥本吗？',
        a: '冬天人少、住宿较便宜，也能看风浪景象，但日照短，部分景点缩减开放或暂停营运。出发前请逐一确认各业者的营业状况。',
      },
    ],
  },
  'mccaigs-tower-walk': {
    slug: 'mccaigs-tower-walk',
    navTitle: '麦凯格塔登山路線',
    metaTitle: '麦凯格塔登山路線、阶梯与所需时间',
    metaDescription:
      '如何步行登上奥本麦凯格塔：海滨直线路線、较平缓的邓克拉根路（Duncraggan Road）路線、俗称 Jacob’s Ladder 的阶梯捷径、坡度、所需时间与注意事项。',
    h1: '步行登上奥本麦凯格塔',
    standfirst:
      '这座塔位于港口上方约 60–70 米处。没有闸口、不需门票、也没有正式的登山口，只有几条巷弄、阶梯小径与道路分别从城镇不同方向上山。',
    updated: '2026年10月',
    quickFacts: [
      { label: '自海滨', value: '上坡约 10–20 分钟' },
      { label: '爬升高度', value: '港口以上约 60–70 米' },
      { label: '自火车站', value: '步行约 20 分钟' },
      { label: '路面', value: '人行道、巷弄与阶梯路段，下雨湿滑' },
    ],
    sections: [
      {
        id: 'how-long',
        title: '走到麦凯格塔要多久？',
        paragraphs: [
          '从海滨一带或阿盖尔广场出发，大多数人约 10–20 分钟就能走到拱门前，时间取决于起点、坡度以及停下来回望的次数。从奥本火车站与渡轮码头出发，建议抓 20 分钟左右。',
          '若走较平缓的邓克拉根路，路程较长但坡度稳定，实际所需时间通常差不多。',
        ],
      },
      {
        id: 'route-seafront',
        title: '路線 1：从海滨直上（最短也最陡）',
        paragraphs: [
          '最直觉的路線是从镇中心出发，沿着标示通往巴特里山与麦凯格塔的巷道与阶梯捷径爬升。这是最短的一条，但也是最陡的。',
        ],
        bullets: [
          '从阿盖尔广场、滨海大道或北堤一带起步',
          '沿着标示 Battery Hill / McCaig’s Tower 的巷道往上走',
          '最后一段穿过开阔草坡与树丛，抵达拱门',
        ],
      },
      {
        id: 'route-duncraggan',
        title: '路線 2：邓克拉根路（坡度较缓）',
        paragraphs: [
          '在镇区南边，邓克拉根路穿过住宅区稳定攀升通往塔区。并非全程都有人行道，请靠面对来车的那一侧行走，并在弯道处留意车辆。',
          '这条也是多数自驾旅客走的路線，若天气干燥且有行李箱或婴儿车，通常会比较好走。',
        ],
      },
      {
        id: 'jacobs-ladder',
        title: 'Jacob’s Ladder 与其他阶梯捷径',
        paragraphs: [
          '几条直攻山丘的路径都是阶梯而非斜坡，其中最陡的在地常被称作 Jacob’s Ladder。它省的是距离，不是力气：要预期一段持续且费力的爬升，且只有部分路段有扶手。',
          '下坡时阶梯对膝盖的负担比道路大，因此不少人选择走阶梯上山、改由邓克拉根路下山。',
        ],
      },
      {
        id: 'conditions',
        title: '穿着与出发时间建议',
        paragraphs: [
          '这是一段不长但确实有坡度、且位置空旷的爬升。天气干燥时一般运动鞋或健走鞋即可；雨后石材表面很滑，建议穿抓地力较好的鞋。',
        ],
        bullets: [
          '穿抓地力好的鞋：阶梯与石材在雨后很滑',
          '多带一件外套：观景点即使在夏天也比海滨风大',
          '部分路段有照明，若冬天看日落后再下山，请带手电筒',
          '若打算留到日落才下山，记得预留更多时间',
        ],
      },
      {
        id: 'accessibility',
        title: '无障碍与生活需求提醒',
        paragraphs: [
          '目前没有全程无障碍的路線可通到塔内。邓克拉根路的上坡较稳定，塔区附近也有少量路边停车位，但最后一段进入景点的路面并不平整。',
          '行动不便的旅客常会改找位于道路上方的 Pulpit Hill 观景点，车行可达，看到的风景相近。若需依赖特定设施，出发前请先查询最新信息。',
        ],
      },
      {
        id: 'extend',
        title: '延伸走法',
        paragraphs: [
          '上到巴特里山后可以继续走。Pulpit Hill 是塔旁的第二处观景点；若往下走回杜诺利方向，就能接上加纳文公路，一路到加纳文沙滩（单程约三公里）。',
        ],
      },
    ],
    faq: [
      {
        q: '登上麦凯格塔的坡很陡吗？',
        a: '从港口爬升约 60–70 米，路程短但确实有坡度。阶梯捷径最陡；邓克拉根路较长但坡度稳定。多数人的感觉是「会喘」而不是「困难」。',
      },
      {
        q: '有捷径可以上麦凯格塔吗？',
        a: '有。从镇中心出发、在地常称为 Jacob’s Ladder 的阶梯捷径是最快的方式，但坡度陡且湿滑，适合脚步稳健的人；下山建议改走马路。',
      },
      {
        q: '可以开车上去，不必走路吗？',
        a: '可以沿着邓克拉根路上山，山顶附近有少量路边停车位，但数量少且部分路段狭窄。许多旅客仍选择把车停在镇中心再步行上山。',
      },
      {
        q: '这条路線适合婴儿车或轮椅吗？',
        a: '只有部分适合。邓克拉根路没有连续的人行道，进入景点的小径有落差也有阶梯，因此无法保证全程无阶梯。相较之下车行可达的 Pulpit Hill 观景点通常较好走。',
      },
      {
        q: '参观要预留多少时间？',
        a: '从镇中心出发约 45 分钟：上山约 15 分钟、在拱门与观景点待 15–20 分钟、下山约 10 分钟。',
      },
    ],
  },
  'mccaigs-tower-history': {
    slug: 'mccaigs-tower-history',
    navTitle: '麦凯格塔历史',
    metaTitle: '麦凯格塔历史：为什么奥本有自己的「斗兽场」',
    metaDescription:
      '奥本为什么有座像斗兽场的建筑：银行家约翰·斯图尔特·麦凯格、1897 至 1902 年的建造过程、为何从未完工、B 级登录建筑身份，以及今日所见的风貌。',
    h1: '麦凯格塔的历史——奥本的未完成斗兽场',
    standfirst:
      '一位银行家的纪念碑、一份给淡季石匠的工作机会，以及一个没有完成的梦想：奥本湾上方的花岗岩围墙背后有好几个故事，而多数人只听过其中一个。',
    updated: '2026年10月',
    quickFacts: [
      { label: '建造年代', value: '1897–1902 年' },
      { label: '发起人', value: '银行家兼慈善家约翰·斯图尔特·麦凯格' },
      { label: '法定身份', value: 'B 级登录建筑（Category B listed）' },
      { label: '别名', value: 'McCaig’s Folly、the Colosseum of Oban' },
    ],
    sections: [
      {
        id: 'who',
        title: '约翰·斯图尔特·麦凯格是谁？',
        paragraphs: [
          '约翰·斯图尔特·麦凯格是奥本富有的银行家与慈善家，偏爱宏大的手笔。他曾出资建设至今仍供应用水的 Bealach 供水工程，也希望在新娘湾上方的山坡留下永久的地标。',
          '当年的记载说他有两项目的：让当地石匠在清淡的冬季仍有工作，以及为麦凯格家族建立一座让来过奥本的旅客都记得的纪念建筑。',
        ],
      },
      {
        id: 'why-colosseum',
        title: '为什么会被拿来跟罗马斗兽场相比？',
        paragraphs: [
          '麦凯格刻意采用罗马圆形剧场的形式：一圈连续的拱形开口，层叠不止一层，以当地花岗岩砌成，让人仰头之际看到的是一座轮廓鲜明、贴着天空的建筑。',
          '正因为如此，这座建筑在地逐渐被称为 the Colosseum of Oban（奥本斗兽场）；「oban colosseum」也因此成为网络上最常被拿来搜寻它的说法之一。',
        ],
      },
      {
        id: 'differences',
        title: '它不是什么：奥本斗兽场 vs 罗马斗兽场',
        paragraphs: [
          '两者的相似只在外形。罗马的弗拉维圆形剧场约于公元 80 年完工，是真正运作的竞技场：地板下有复杂的地下设施，看台可容纳数万人，举办角斗与各式表演。',
          '麦凯格塔则是 19 世纪的「folly」（装饰性奇观建筑）：一圈无实用功能的石墙外壳，没有场地、没有看台、也没有任何表演。它的拱门是为了框住风景，而不是围住观众。称它为奥本斗兽场是流传开来的昵称，不代表它有过竞技功能。',
        ],
        bullets: [
          '罗马：实用的圆形剧场，约公元 80 年完工，可容纳数万名观众',
          '奥本：1897 年动工的花岗岩装饰建筑，从未封顶，作纪念与观景之用',
          '共同点：层叠的拱廊外墙，从外侧看像一个石头「碗」',
        ],
      },
      {
        id: 'unfinished',
        title: '为什么永远没有完工？',
        paragraphs: [
          '工程自 1897 年动工，在麦凯格于 1902 年过世后不久停工，只完成外墙与拱门。中央区域原本要设置博物馆与艺术画廊，并摆放麦凯格家族的雕像，但这些从来没有建成。',
          '至于确切原因众说纷纭——经费、遗产争议、附带的条件都被提过，因此最保守的说法是：资金与推动力都随着他一起消失了。',
        ],
      },
      {
        id: 'since',
        title: '从野心到开放的草坡',
        paragraphs: [
          '如今内部整理为开放公共绿地，设有座椅与植栽，随时可以免费进入。这座建筑被列为 B 级登录建筑，代表它具有高于地方价值的重要性而受到保护，并由地方单位维护。',
          '登录身份不代表冻结：修缮工作的目标是维持花岗岩与灰浆的状况，同时也接受它永远是一座未完成的建筑。',
        ],
      },
      {
        id: 'reading-it',
        title: '造访时这样看这座建筑',
        paragraphs: [
          '进入后不妨沿拱廊走完整圈：被加宽的开口正好框住奥本湾与下方的航线，而各拱门的差异也透露了不同年代的修补痕迹。现场另有说明牌讲述当地版本的建造故事。',
        ],
      },
      {
        id: 'timeline',
        title: '大事年表',
        paragraphs: ['以下简要整理关于这座建筑较常被引用的记载。'],
        bullets: [
          '1897 年：为约翰·斯图尔特·麦凯格动工兴建',
          '1902 年：麦凯格在计划完成前去世',
          '20 世纪初：工程停工；计划中的博物馆、画廊与家族雕像从未兴建',
          '20 世纪后期：以公共休憩用地形式维护管理',
          '今日：B 级登录建筑，俯瞰奥本湾的免费观景点',
        ],
      },
    ],
    faq: [
      {
        q: '为什么麦凯格塔被称作「奥本斗兽场」？',
        a: '因为它的层叠拱廊以当地花岗岩砌成，刻意呼应罗马圆形剧场的形式。尽管这里没有场地、没有看台、也从未举办过任何活动，昵称仍流传下来——它是 19 世纪的装饰性建筑，不是运作中的竞技场。',
      },
      {
        q: '麦凯格塔真的是罗马时期的建筑吗？',
        a: '不是。它自 1897 年由奥本银行家约翰·斯图尔特·麦凯格动工，是受到罗马式样启发的维多利亚时期建筑，比罗马斗兽场晚了 1,800 多年。',
      },
      {
        q: '为什么又叫它 McCaig’s Folly？',
        a: '因为它从未完工，也从未达成原本的设计用途。「Folly」这个传统用语，指的就是没有实用功能的装饰性建筑。',
      },
      {
        q: '现在由谁管理麦凯格塔？',
        a: '场地作为公共休憩用地由地方维护，并受 B 级登录建筑身份保护。最新管理资讯请查询阿盖尔-比特郡议会与苏格兰历史环境局。',
      },
      {
        q: '可以走进塔内吗？',
        a: '可以。中央区域作为花园与观景点免费开放。建筑内部并没有楼板楼层或屋顶，你走进去的是围墙围出的开放空间。',
      },
      {
        q: '麦凯格塔是登录建筑吗？',
        a: '是的，它被列为 B 级登录建筑（Category B），代表具有高于地方层级的重要性。你可以在苏格兰历史环境局的门户网站查询该笔登录纪录。',
      },
    ],
  },
  'mccaigs-tower-parking': {
    slug: 'mccaigs-tower-parking',
    navTitle: '麦凯格塔停车',
    metaTitle: '麦凯格塔停车：奥本哪里可以停车',
    metaDescription:
      '参观麦凯格塔该怎么停车：山顶邓克拉根路的路边车位、镇中心与海滨停车场、大型车辆与身心障碍者的注意事项，以及如何开车与步行上山搭配。',
    h1: '麦凯格塔（McCaig’s Tower）停车攻略',
    standfirst:
      '这座塔位于一条狭窄住宅区道路的顶端，车位仅有寥寥几个。把车停在哪里，决定了你接下来要走多陡的坡。',
    updated: '2026年10月',
    quickFacts: [
      { label: '山顶停车', value: '邓克拉根路上少量路边车位' },
      { label: '收费标准', value: '依现场告示为准，镇区停车场白天多需付费' },
      { label: '现场厕所', value: '无，最近的设施在镇中心' },
      { label: '门票', value: '免费，没有售票口或闸口' },
    ],
    sections: [
      {
        id: 'on-hill',
        title: '可以停在麦凯格塔旁边吗？',
        paragraphs: [
          '邓克拉根路靠近塔区的一侧有少量路边车位，但数量非常有限，夏季或周末无法保证有位。这些都是一般住宅街道，切勿挡住车道、出入口或会车空间。',
          '道路本身狭窄且有多处急弯，会车时请减速慢行。',
        ],
      },
      {
        id: 'in-town',
        title: '镇中心与海滨停车场',
        paragraphs: [
          '多数旅客会把车停在奥本镇内——滨海大道沿线或镇内的收费停车场——再步行 10–20 分钟上山。收费与机器由阿盖尔-比特郡议会设定，并随季节调整，请以现场告示为准。',
          '停在镇区也让你靠近咖啡店、公共厕所与商店，这些在上方山丘都没有。',
        ],
      },
      {
        id: 'blue-badge',
        title: '身心障碍停车位与无阶梯动线',
        paragraphs: [
          '持有蓝色徽章者可在邓克拉根路有空位时使用这些车位，但任何季节都无法保证有位。议会停车场的收费与停放时间规定请以现场告示为准。',
          '通往纪念物内部的最后一段路面并不平整，因此即使从上方停车出发，也无法保证全程无阶梯。相较之下，车行可达的 Pulpit Hill 观景点通常较好抵达。',
        ],
      },
      {
        id: 'coaches',
        title: '游览车、露营车与过夜',
        paragraphs: [
          '塔区没有游览车停车场。大型车辆通常在镇中心上下客，不会开上邓克拉根路；大型车与露营车应改用镇内标示的停车场，不要尝试开上山坡的住宅街道。',
          '过夜与露宿另有当地规定，请先查询阿盖尔-比特郡议会的最新资讯，或使用有设施的合法营地。',
        ],
      },
      {
        id: 'plan',
        title: '自驾旅客的简单做法',
        paragraphs: ['以下做法能让车程轻松，同时仍拿得到风景。'],
        bullets: [
          '把车停在标示清楚的镇中心或海滨停车场，并预留足够的步行时间',
          '走坡度较缓的邓克拉根路上山，约 15 分钟',
          '在拱门与观景点停留 20–30 分钟',
          '由阶梯捷径往海滨方向下山，路程最快',
          '若开车上山顶却客满，可先让乘客下车，再把车开回镇区停',
        ],
      },
      {
        id: 'facilities',
        title: '山上有什么、没有什么',
        paragraphs: [
          '麦凯格塔现场没有厕所、咖啡店、垃圾桶或游客中心，它只是一片开放草坡与未完成的石壳建筑，通常只有几张长椅与一两块说明牌。其他设施都要走回奥本镇内。',
          '请自行带走垃圾，并留意山顶的风通常比镇中心强。',
        ],
      },
    ],
    faq: [
      {
        q: '麦凯格塔附近有免费停车吗？',
        a: '有时有：邓克拉根路与邻近住宅街道在有条件时提供少量车位，但很快就满，而且必须保持邻户出入口畅通。除此之外，奥本镇区的停车场白天多数需要付费。',
      },
      {
        q: '可以一路开车到麦凯格塔吗？',
        a: '可以走邓克拉根路上山，山顶附近有少量路边车位。这条路是狭窄的住宅道路，请减速慢行、不要挡住车道。',
      },
      {
        q: '从最近的停车位走到塔要多久？',
        a: '若在邓克拉根路找到车位，走几分钟略显不平的路面就到；若停在镇中心，则需上坡约 10–20 分钟。',
      },
      {
        q: '麦凯格塔有厕所吗？',
        a: '没有。现场没有厕所、商店或咖啡店。公共厕所、咖啡店与商店都在奥本镇中心，往下走一小段路即可。',
      },
      {
        q: '游览车会开到麦凯格塔吗？',
        a: '通常不会。因为巴特里山的道路不适合大型车辆，游览车一般在镇中心上下客，旅客再依上面提到的方式走上山。',
      },
    ],
  },
};

export const topics: Record<Locale, Record<TopicSlug, TopicContent>> = {
  en: enTopics,
  zh: zhTopics,
};

export function getTopic(locale: Locale, slug: TopicSlug): TopicContent {
  return topics[locale][slug] ?? topics.en[slug];
}

export function topicList(locale: Locale): TopicContent[] {
  return (Object.keys(topics.en) as TopicSlug[]).map((slug) => getTopic(locale, slug));
}
