import { ARMLS_SOURCE_LINE, money, moneyCents } from './format';
import type { CommunityGuide, MarketRow } from './types';

const singleFamily: MarketRow = {
  propertyType: 'Single-family',
  closedSales: 147,
  medianSoldPrice: 755_000,
  soldPriceMin: 410_000,
  soldPriceMax: 3_900_000,
  medianPricePerSqFt: 310.5,
  medianDaysOnMarket: 54,
  activeListings: 37,
};

const attached: MarketRow = {
  propertyType: 'Townhouse and condo',
  closedSales: 12,
  medianSoldPrice: 450_000,
  soldPriceMin: 375_000,
  soldPriceMax: 605_000,
  medianPricePerSqFt: 279.41,
  pricePerSqFtSuffix: ' (townhouse)',
  medianDaysOnMarket: 95,
  daysSuffix: ' (townhouse)',
  activeListings: 8,
};

const hoa = {
  count: 184,
  quarterly: 534.99,
  monthly: 178.33,
  monthlyMin: 130,
  monthlyMax: 209.73,
  windsongQuarter: 94.2,
};

const priceAnswer = `The median sold price for single-family homes in the 12 months ending December 7, 2026 was ${money(singleFamily.medianSoldPrice)} (range ${money(singleFamily.soldPriceMin)} to ${money(singleFamily.soldPriceMax)}). Attached homes (11 townhouses and one condo) had a median sold price of ${money(attached.medianSoldPrice)} (range ${money(attached.soldPriceMin)} to ${money(attached.soldPriceMax)}). ${ARMLS_SOURCE_LINE} Prices vary widely by enclave and home type, so ask me for a breakdown by area.`;

export const lasSendas: CommunityGuide = {
  slug: 'las-sendas',
  name: 'Las Sendas',
  cityName: 'Mesa',
  citySlug: 'mesa',
  cityCrumbLinks: true,
  h1: 'Las Sendas, Mesa, Arizona: A Local Guide',
  title: 'Las Sendas, Mesa AZ: Homes and Events | Dan Shelhamer',
  description:
    'A local guide to Las Sendas in East Mesa, AZ: HOA assessments, golf, trails, schools, nearby favorites and events, from Realtor Dan Shelhamer.',
  intro:
    'Las Sendas is a master-planned community in East Mesa, set at the foothills of Usery Mountain Regional Park and bordering the Tonto National Forest. The homeowners association reports more than 3,400 homes, with pools, courts, trails, vehicle gates and an on-site association office. This guide explains how the HOA works, what residents can use, what is open to everyone, nearby schools, and places to go.',
  cardText: 'Master-planned community in East Mesa, at the foothills of Usery Mountain Regional Park.',
  postalCode: '85207',
  streetAddress: '7900 E. Eagle Crest Drive',
  officialUrl: 'https://www.mylassendas.org/home/',
  quickFacts: [
    { label: 'Location', value: 'East Mesa, ZIP 85207' },
    {
      label: 'Type',
      value: 'Master-planned community made up of enclaves, with vehicle gates. The Las Sendas Golf Club is a separate business.',
    },
    { label: 'Size', value: 'More than 3,400 homes, per the homeowners association' },
    { label: 'HOA', value: 'Yes. Las Sendas Community Association. Assessments are billed quarterly.' },
    {
      label: 'Homes',
      value: 'Production and custom homes, plus separate Windsong, Las Sendas Mountain and Cachet condominium areas',
    },
  ],
  market: {
    scope:
      'Closed sales from December 7, 2025 to December 7, 2026, for all Las Sendas enclaves in the pull, including Cachet, Desert Vistas, Ironwood Pass, Sonoran Hills/Heights, Trailridge, Echo Canyon, Rolling Hills, Sanctuary and Mountain Gate.',
    rows: [singleFamily, attached],
    sizes: [
      {
        label: 'Single-family homes',
        sqftMin: 1372,
        sqftMax: 7251,
        lotMin: 2430,
        lotMax: 89468,
        acresMin: '0.06',
        acresMax: '2.05',
        yearMin: 1996,
        yearMax: 2026,
      },
      {
        label: 'Attached homes',
        sqftMin: 1311,
        sqftMax: 2460,
        lotMin: 90,
        lotMax: 1672,
        yearMin: 2001,
        yearMax: 2003,
      },
    ],
    notes: [
      'The 12 attached sales include 11 townhouses and one Cachet condo. The condo\'s price per square foot was $310.37. Its days on market was recorded as 0 and is omitted from the median days column because it is a single sale. Of the 8 active attached listings, 7 were townhouses and 1 was a condo. About 92.5% of closed sales were single-family homes and about 7.5% were attached. A by-enclave price breakdown was not in this pull.',
    ],
  },
  sections: [
    {
      id: 'overview',
      jump: 'Overview',
      title: 'Community overview',
      blocks: [
        { kind: 'h3', text: 'Location and boundaries' },
        {
          kind: 'p',
          text: 'The Las Sendas Community Association describes the community as located at the foothills of Usery Mountain Regional Park and bordering the Tonto National Forest. The association office, called the Trailhead Members Club, is at 7900 E. Eagle Crest Drive, Mesa, AZ 85207. The association publishes a [community map](https://www.mylassendas.org/editor_upload/File/_Community%20Map_2023_02_13.pdf) showing enclaves, trails and statues, dated February 2023. Its FAQ describes the Trailridge, Windsong and Grayfox enclaves as south of McDowell Road. A detailed boundary description is not stated in the sources reviewed, so none is given here.',
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: "The association's FAQ traces the community to a planned community called Falcon Ridge. In 1995, Blandford Homes took over the project and renamed it Las Sendas. The FAQ also records that sixteen bronze sculptures were bought in 1995 for Falcon Ridge's hiking trails. Ten were still on the property in 2007, and the association has since cleaned, lit and relocated pieces.",
        },
        { kind: 'h3', text: 'Architecture and layout' },
        {
          kind: 'p',
          text: "Las Sendas is organized into enclaves. The association's FAQ refers to reprogramming all 62 gates and describes each home having its own gate code. The association's governing documents list separate design guidelines for production homes, existing custom homes and new custom construction, plus separate declarations for Windsong and Las Sendas Mountain. For Cachet Condominiums, the association directs owners to United Community Management for additional assessments or fees. No single architectural style is documented in the sources reviewed, so none is claimed.",
        },
        { kind: 'h3', text: 'What makes Las Sendas distinct' },
        {
          kind: 'ul',
          items: [
            "A desert-edge setting next to a regional park and national forest, with trails inside the community and the Hawes Trail bordering it.",
            'An association-owned collection of bronze sculptures displayed at sites around the community.',
            "A semi-private golf club on the community's edge that sells public tee times.",
          ],
        },
        {
          kind: 'note',
          text: 'lassendas.com is the Las Sendas Golf Club, a separate business. The homeowners association is at mylassendas.org.',
        },
      ],
    },
    {
      id: 'housing',
      jump: 'Housing',
      title: 'Housing and real estate',
      showHousingForms: true,
      blocks: [
        { kind: 'h3', text: 'Homes and lots' },
        {
          kind: 'p',
          text: 'Closed sales in the 12 months ending December 7, 2026 were about 92.5% single-family homes and about 7.5% attached homes (townhouses and one condo) (based on information from ARMLS for the period December 7, 2025 through December 7, 2026).',
        },
        {
          kind: 'p',
          text: 'The association identifies production homes, custom homes, the Windsong tract, the Las Sendas Mountain tract and Cachet Condominiums. Which homes sit in which tract is something to confirm by address.',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: 'Las Sendas Community Association is a nonprofit run by a homeowner-elected board and professionally managed by CCMC. Members pay assessments quarterly, due January 1, April 1, July 1 and October 1. Payments received after the 15th of those months are subject to late fees.',
        },
        {
          kind: 'table',
          caption: 'Quarterly assessments',
          headers: ['Item', '2026 (quarterly)', '2027 (quarterly)'],
          rows: [
            ['All Las Sendas lots', '$534.99', '$554.17'],
            ['Windsong lots', 'cost plus $94.20', 'cost plus $97.58'],
            ['Las Sendas Mountain lots', 'cost plus $54.00', 'cost plus $55.94'],
          ],
        },
        {
          kind: 'p',
          text: 'Cachet Condominiums have additional assessments handled through United Community Management. The Las Sendas Golf Club is not part of the association and has its own membership rates.',
        },
        {
          kind: 'p',
          text: `HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings, including closed sales in that period and active listings as of December 7, 2026), were billed quarterly. The master assessment in those listings was ${moneyCents(hoa.quarterly)} per quarter (${moneyCents(hoa.monthly)} per month), matching the association's 2026 figure. The monthly equivalent range across those listings was ${moneyCents(hoa.monthlyMin)} to ${moneyCents(hoa.monthlyMax)}. Some gated enclaves have a sub-association fee in addition to the master assessment. Windsong, for example, adds ${moneyCents(hoa.windsongQuarter)} per quarter. ${ARMLS_SOURCE_LINE} Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
        },
        {
          kind: 'p',
          text: "Resale costs listed by the association: a Las Sendas transfer fee of $2,140.00 for homes sold in 2026, equal to the annual assessment (it was $1,945.68 in 2025); a resale and lien estoppel disclosure fee of $382.00; a HomeWiseDocs fee of $18.00; no capital improvement fee; and one quarter's assessment collected at closing. The page does not say who pays the transfer fee. That depends on the purchase contract. Fees change, so confirm amounts for a specific address.",
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: "As of December 7, 2026, the Las Sendas Community Association's public website does not advertise production new homes or a builder sales office. The association does publish New Custom Home Construction Guidelines, so custom building remains subject to design review. Whether a vacant custom lot is for sale changes and has to be confirmed with a current listing search. This page does not list lot prices. Closed sales in the 12 months ending December 7, 2026 included homes built in 2026, which can reflect custom or recent construction already sold. For general guidance on contracts and builders, see [new construction in the East Valley](/new-construction/).",
        },
        { kind: 'market' },
        { kind: 'h3', text: 'Homes for sale and recent sales' },
        {
          kind: 'p',
          text: 'No IDX feed exists on the site yet, so this page does not show a live list of homes. Until one is added, use the two short forms below. For a broader, multi-city search, use the [home search form](/property-search/).',
        },
      ],
    },
    {
      id: 'lifestyle',
      jump: 'Lifestyle',
      title: 'Lifestyle and amenities',
      blocks: [
        { kind: 'h3', text: 'Public amenities (open to anyone)' },
        {
          kind: 'ul',
          items: [
            'Las Sendas Golf Club (7555 Eagle Crest Drive): the club describes itself as semi-private and offers tee times to the general public. Non-members can call the pro shop or use its online portal. The club lists a collared-shirt dress code.',
            'The Patio & Grille at the golf club: the club says the restaurant is open to the public and takes reservations through OpenTable.',
            'Usery Mountain Regional Park (Maricopa County Parks, 3939 N. Usery Pass Road): a Maricopa County regional park next to the community. See the county page for trails, hours and fees.',
            'Tonto National Forest: a national forest that borders the community.',
          ],
        },
        { kind: 'h3', text: 'Resident and member amenities (not open to the public)' },
        {
          kind: 'ul',
          items: [
            'Association pools and courts: the Trailhead pool and Boulder Mountain Pool, plus tennis and pickleball courts, are opened with a pool access card. Each property receives one complimentary card, with up to three per property and extra cards at $50 each.',
            "Bocce and court reservations: tennis, pickleball and bocce courts, ramadas and park fields are reserved through the association's reservation system.",
            'The Trailhead Members Club: association offices and banquet rooms. Rentals follow association policies and pricing that differ for residents and non-residents.',
            'Pickleball capacity: the association has an ad-hoc working group evaluating additional pickleball court capacity, with meeting minutes posted through November 2026.',
            'Las Sendas Spa & Fitness Center: a separate fitness and spa business with its own membership. Check its site for who can join.',
          ],
        },
      ],
    },
    {
      id: 'schools',
      jump: 'Schools',
      title: 'Schools and education',
      blocks: [
        { kind: 'h3', text: 'School district and official resources' },
        {
          kind: 'p',
          text: "According to the association's FAQ, Las Sendas is in Mesa Public Schools. Official resources: [Mesa Public Schools](https://www.mpsaz.org/) and its [Find My School locator](https://experience.arcgis.com/experience/73a3f873d9c040348d6e723ed4b48af4), where you enter an exact address.",
        },
        { kind: 'h3', text: 'School list (names and grade levels only)' },
        {
          kind: 'p',
          text: "The association FAQ lists these schools:",
        },
        {
          kind: 'ul',
          items: [
            '[Las Sendas Elementary](https://lassendas.mpsaz.org/), located within the community, per the association\'s Chamber of Commerce listing.',
            '[Fremont Junior High School](https://fremont.mpsaz.org/) (grades 7 to 8).',
            '[Red Mountain High School](https://rmhs.mpsaz.org/o/rmhs/) (grades 9 to 12).',
          ],
        },
        {
          kind: 'note',
          text: 'School assignments depend on the exact address and can change. Confirm boundaries and enrollment eligibility directly with the district.',
        },
      ],
    },
    {
      id: 'getting-around',
      jump: 'Getting around',
      title: 'Getting around',
      blocks: [
        { kind: 'h3', text: 'Major roads and highways' },
        {
          kind: 'p',
          text: 'The association office and golf club are on Eagle Crest Drive, and Usery Mountain Regional Park is reached from Usery Pass Road. The nearest freeway from the Trailhead Members Club is Loop 202 (Red Mountain Freeway), reached by local streets including Power Road or McDowell Road.',
        },
        { kind: 'h3', text: 'Airports' },
        {
          kind: 'p',
          text: 'Approximate typical driving times, without live traffic, from the Trailhead Members Club at 7900 E. Eagle Crest Drive, measured December 7, 2026 (America/Phoenix) with OpenStreetMap routing (OSRM). These are not live Google Maps traffic estimates and will vary with time of day.',
        },
        {
          kind: 'ul',
          items: [
            'Phoenix Sky Harbor International Airport: about 33 minutes and 22.6 miles, primarily via Loop 202 (Red Mountain Freeway).',
            'Phoenix-Mesa Gateway Airport area (Sossaman Road): about 27 minutes and 17.4 miles, primarily via Loop 202 (Red Mountain and Santan Freeways) and Sossaman Road.',
          ],
        },
      ],
    },
    {
      id: 'favorites',
      jump: 'Local favorites',
      title: 'Local favorites',
      blocks: [],
      favorites: [
        {
          name: 'Las Sendas Golf Club',
          kind: 'Golf, semi-private',
          address: '7555 Eagle Crest Dr, Mesa',
          url: 'https://www.lassendas.com/',
          note: 'A par 72 desert course designed by Robert Trent Jones, Jr., with public tee times alongside member play.',
        },
        {
          name: 'The Patio & Grille',
          kind: 'Restaurant',
          address: '7555 Eagle Crest Dr, Mesa',
          url: 'https://www.lassendas.com/dining/',
          note: 'Outdoor dining at the golf club, open to the public. The club lists a Saturday and Sunday brunch from 8 a.m. to 2 p.m.',
        },
        {
          name: 'Usery Mountain Regional Park',
          kind: 'County park',
          address: '3939 N. Usery Pass Rd, Mesa',
          url: 'https://www.maricopacountyparks.net/park-locator/usery-mountain-regional-park/',
          note: 'A Maricopa County regional park near the community. The county page has current trail, hours and fee information.',
        },
        {
          name: 'Tonto National Forest',
          kind: 'National forest',
          address: 'Borders the community',
          url: 'https://www.fs.usda.gov/r03/tonto',
          note: 'A national forest that borders the community. The Forest Service site has recreation and camping information.',
        },
        {
          name: 'Las Sendas Spa & Fitness Center',
          kind: 'Fitness and spa',
          address: 'See the business site',
          url: 'https://www.lsfitspa.com/',
          note: 'A separate fitness and spa business that lists group fitness, personal training and spa services. Membership terms are on its site.',
        },
        {
          name: 'Hawes Trail',
          kind: 'Trail',
          address: 'Borders the community',
          url: 'https://www.mylassendas.org/faq/',
          note: "The association's FAQ points hikers to the Hawes Trail, which connects to community trails. An official trail-alliance site was not confirmed, so this link goes to the association FAQ.",
        },
      ],
    },
    {
      id: 'events',
      jump: 'Events',
      title: 'Upcoming events',
      showWeekendForm: true,
      blocks: [
        {
          kind: 'p',
          text: 'Few public events are verified. Only organizer-confirmed public items appear. Golf leagues, members-only dinners and association events labeled members-only are not listed. A December 26 "Public Play Day" on the club calendar carries a Members Only tag, so it is not shown here.',
        },
      ],
      events: [
        {
          name: 'Weekend brunch at The Patio & Grille',
          when: 'Saturdays and Sundays, 8:00 a.m. to 2:00 p.m. The club calendar lists December 12, 13, 19, 20, 26 and 27, 2026.',
          where: 'Las Sendas Golf Club, 7555 Eagle Crest Drive, Mesa, AZ 85207.',
          cost: 'Priced from the menu. Reservations are recommended through OpenTable or the club.',
          detail: 'A recurring restaurant service at the golf club, open to the public. This is not a ticketed event.',
          url: 'https://www.lassendas.com/event/saturday-brunch/2026-12-12/',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Does Las Sendas have an HOA?',
      answer: `Yes. Las Sendas Community Association is a nonprofit governed by a homeowner-elected board. For 2026, most lots pay ${moneyCents(hoa.quarterly)} per quarter, rising to $554.17 per quarter in 2027. Windsong and Las Sendas Mountain lots pay an added amount. HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings), showed the same ${moneyCents(hoa.quarterly)} quarterly master assessment, with a monthly equivalent range of ${moneyCents(hoa.monthlyMin)} to ${moneyCents(hoa.monthlyMax)}. Some gated enclaves add a sub-association fee. Windsong, for example, adds ${moneyCents(hoa.windsongQuarter)} per quarter. Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
    },
    {
      question: 'Is Las Sendas a gated community?',
      answer:
        'Las Sendas is made up of enclaves, and the association operates vehicle gates and describes each home having its own gate code. Confirm gate details for the specific enclave.',
    },
    {
      question: 'Is the Las Sendas Golf Club part of the HOA?',
      answer:
        "No. The association's FAQ says the golf club is a separate entity not associated with the association, and residents contact the club for membership rates.",
    },
    {
      question: 'Can the public play golf at Las Sendas?',
      answer: 'Yes. The club describes itself as semi-private and offers tee times to the general public.',
    },
    {
      question: 'What amenities does the Las Sendas HOA offer?',
      answer:
        'Association pools (Trailhead and Boulder Mountain), tennis and pickleball courts, bocce, parks and ramadas, trails and the Trailhead Members Club, with access by pool card and reservations.',
    },
    {
      question: 'What are the HOA transfer fees when buying or selling in Las Sendas?',
      answer:
        "The association lists a transfer fee equal to the annual assessment, $2,140.00 for 2026 sales, plus a $382.00 disclosure fee, an $18.00 HomeWiseDocs fee, and one quarter's assessment collected at closing.",
    },
    {
      question: 'Which school district serves Las Sendas?',
      answer:
        "The association's FAQ lists Mesa Public Schools and names Las Sendas Elementary, Fremont Junior High and Red Mountain High School. Confirm assignments for a specific address with the district.",
    },
    {
      question: 'Are there trails near Las Sendas?',
      answer:
        'Yes. The association describes trails inside the community, and its FAQ refers hikers to the Hawes Trail that borders it. Usery Mountain Regional Park is also nearby.',
    },
    { question: 'What is the average home price in Las Sendas?', answer: priceAnswer },
  ],
  sources: [
    {
      label: 'Mesa Chamber of Commerce listing for Las Sendas Community Association',
      url: 'https://business.mesachamber.org/list/Details/las-sendas-community-association-1651201',
    },
    { label: 'Las Sendas Community Association, Contact', url: 'https://www.mylassendas.org/contact/' },
    { label: 'Las Sendas Golf Club', url: 'https://www.lassendas.com/' },
    { label: 'Las Sendas Golf Club contact', url: 'https://www.lassendas.com/contact/' },
    { label: 'Assessments and Payments', url: 'https://www.mylassendas.org/assessments-payments/' },
    { label: 'Association documents', url: 'https://www.mylassendas.org/my-association-business/' },
    { label: 'Las Sendas welcome', url: 'https://www.mylassendas.org/welcome-new-residents/' },
    {
      label: 'Community map PDF, February 2023',
      url: 'https://www.mylassendas.org/editor_upload/File/_Community%20Map_2023_02_13.pdf',
    },
    { label: 'Las Sendas Community Association FAQ', url: 'https://www.mylassendas.org/faq/' },
    { label: 'Tee times', url: 'https://www.lassendas.com/golf/tee-times/' },
    { label: 'Dining', url: 'https://www.lassendas.com/dining/' },
    { label: 'Home sales and fees', url: 'https://www.mylassendas.org/homesales/' },
    {
      label: 'Usery Mountain Regional Park',
      url: 'https://www.maricopacountyparks.net/park-locator/usery-mountain-regional-park/',
    },
    { label: 'Tonto National Forest', url: 'https://www.fs.usda.gov/r03/tonto' },
    { label: 'Pickleball Development Working Group', url: 'https://www.mylassendas.org/pickleball-development/' },
    { label: 'Las Sendas Spa and Fitness Center', url: 'https://www.lsfitspa.com/' },
    { label: 'Mesa Public Schools', url: 'https://www.mpsaz.org/' },
    { label: 'Las Sendas Elementary', url: 'https://lassendas.mpsaz.org/' },
    { label: 'Fremont Junior High School', url: 'https://fremont.mpsaz.org/' },
    { label: 'Red Mountain High School', url: 'https://rmhs.mpsaz.org/o/rmhs/' },
    {
      label: 'OpenStreetMap routing (OSRM), measured December 7, 2026 from 7900 E. Eagle Crest Drive',
      url: 'https://router.project-osrm.org',
    },
  ],
  related: [
    { href: '/communities/mesa/', label: 'Mesa communities' },
    { href: '/communities/', label: 'All communities' },
    { href: '/communities/eastmark/', label: 'Eastmark' },
    { href: '/communities/cadence-at-gateway/', label: 'Cadence at Gateway' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/assumable-mortgages/', label: 'Assumable mortgages' },
  ],
};
