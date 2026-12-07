import { ARMLS_SOURCE_LINE, money } from './format';
import type { CommunityGuide, MarketRow } from './types';

const singleFamily: MarketRow = {
  propertyType: 'Single-family',
  closedSales: 63,
  medianSoldPrice: 635_000,
  soldPriceMin: 395_000,
  soldPriceMax: 1_079_000,
  medianPricePerSqFt: 249.15,
  medianDaysOnMarket: 97,
  activeListings: 21,
};

const hoa = { count: 84, median: 137, min: 125, max: 258, subExample: 101 };

const priceAnswer = `The median sold price for single-family homes in the 12 months ending December 7, 2026 was ${money(singleFamily.medianSoldPrice)} (range ${money(singleFamily.soldPriceMin)} to ${money(singleFamily.soldPriceMax)}), based on ${singleFamily.closedSales} sales. ${ARMLS_SOURCE_LINE}`;

export const harvestQueenCreek: CommunityGuide = {
  slug: 'harvest-queen-creek',
  name: 'Harvest Queen Creek',
  cityName: 'Queen Creek',
  citySlug: 'queen-creek',
  cityCrumbLinks: false,
  h1: 'Harvest Queen Creek, Arizona: A Local Guide',
  title: 'Harvest Queen Creek AZ: Homes, HOA, Events | Dan Shelhamer',
  description:
    'A local guide to Harvest in Queen Creek, AZ: the HOA, resident amenities, current new homes, schools and nearby events, from Realtor Dan Shelhamer.',
  intro:
    "Harvest is a master-planned community in Queen Creek built around Grange Park and a farm-inspired set of pocket parks. The landscape planner's project page names Terra West Communities, in partnership with Brookfield Residential, as the client. This guide covers what the planner and the HOA publish, what is resident-only, a current new-home offering, nearby schools, and public events in the area.",
  cardText: 'Master-planned community in Queen Creek, built around Grange Park, on 414 acres with 1,245 lots.',
  postalCode: '85142',
  streetAddress: '25733 S. Harvest Lake Drive',
  officialUrl: 'https://www.harvestqueencreek.org/',
  quickFacts: [
    { label: 'Location', value: 'Queen Creek, Arizona 85142. The HOA clubhouse address is 25733 S. Harvest Lake Drive.' },
    { label: 'Size', value: "414 acres and 1,245 lots, per the landscape planner's project page" },
    { label: 'Client', value: 'Terra West Communities in partnership with Brookfield Residential, named by the planner' },
    {
      label: 'HOA',
      value: `Harvest Queen Creek Community Association, managed by AAM. Assessments are billed monthly. ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings), reported a master median of $${hoa.median} per month.`,
    },
    { label: 'Signature space', value: 'Grange Park, which won a 2021 Gold Nugget Merit Award for Best Community Amenity' },
  ],
  market: {
    scope:
      'Closed sales from December 7, 2025 to December 7, 2026, for Harvest Queen Creek, Harvest at Queen Creek, and the recorded plat parcels included in the pull. The pull lists ZIP codes 85140 and 85142. All 63 closed sales were recorded as single-family homes.',
    rows: [singleFamily],
    sizes: [
      {
        label: 'Homes',
        sqftMin: 1399,
        sqftMax: 4735,
        lotMin: 5624,
        lotMax: 22779,
        acresMin: '0.13',
        acresMax: '0.52',
        yearMin: 2020,
        yearMax: 2026,
      },
    ],
    notes: [],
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
          text: "Harvest is in Queen Creek, Arizona, ZIP 85142. The association's community address is 25733 S. Harvest Lake Drive, Queen Creek. A complete official boundary description was not found on the Town of Queen Creek or association pages reviewed on December 7, 2026. Typical driving routes from the clubhouse use East Riggs Road and South Rittenhouse Road.",
        },
        { kind: 'h3', text: 'History and design' },
        {
          kind: 'p',
          text: "The landscape architecture firm RVi Planning describes Harvest as a community shaped by Queen Creek's agricultural past, with parks, gardens and gathering spaces. Its project page lists 414 acres and 1,245 lots, Terra West Communities as the client in partnership with Brookfield Residential, and a 2021 Merit Award in the PCBC Gold Nugget Awards for Best Community Amenity (Grange Park). RVi describes themed pocket parks, including spaces for growing produce, communal farm tables and a solstice park.",
        },
        { kind: 'h3', text: 'What makes Harvest distinct' },
        {
          kind: 'ul',
          items: [
            'A central park, Grange Park, with smaller themed pocket parks around the community.',
            'A resident clubhouse with a pavilion and pool area, accessed with a fob.',
            'A farm-and-garden design theme that carries through the park spaces.',
          ],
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
          text: 'Closed sales in the 12 months ending December 7, 2026 were all recorded as single-family homes (based on information from ARMLS for the period December 7, 2025 through December 7, 2026).',
        },
        {
          kind: 'p',
          text: 'The pull covered Harvest Queen Creek, Harvest at Queen Creek, and recorded plat parcels 1-1, 1-2, 1-4, 1-5, 1-7, 2-1 through 2-6, and 3-1 through 3-3. Past builders other than the current Pulte offering below are not named in this pull.',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: "The Harvest Queen Creek Community Association manages the common areas and community affairs, and every owner is automatically a member. The association's April 2021 welcome packet says the community is managed by Associated Asset Management (AAM), that the board was appointed by the developer at that time (declarant control), and that amenity access uses a fob. The association's community page, checked December 7, 2026, says assessments are billed monthly, are late after the 15th, and that exterior changes need Architectural Committee approval with a review period of up to 45 days. If payment is not received by the 30th, a demand fee is charged. If payment is not received by the 45th, a lien may be placed on the property. The public community-information page does not publish the regular assessment dollar amount, or the dollar amounts of the late charge and demand fee. These pages carry 2017 and 2021 dates.",
        },
        {
          kind: 'p',
          text: `HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings, including closed sales in that period and active listings as of December 7, 2026), showed a master median of $${hoa.median} per month and a range of $${hoa.min} to $${hoa.max} per month. Some gated parcels add a sub-association fee. One example in that pull was $${hoa.subExample} per month. ${ARMLS_SOURCE_LINE} Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: 'Pulte Homes lists a Harvest Enchantment Series community. Its official page, checked December 7, 2026, showed a model for sale, prices from $719,990, and plans from 3,148 to 3,623 square feet, with visits by appointment. Builder prices and availability change often. Check [Pulte\'s page](https://www.pulte.com/homes/arizona/phoenix/queen-creek/harvest-enchantment-series-210900) for current details.',
        },
        {
          kind: 'p',
          text: "As of December 7, 2026, no other official builder sales page advertising an active Harvest collection was found. David Weekley Homes' official Queen Creek page listed only Suelo at Legado West and Tierra at Legado West, not Harvest. Lennar's official Queen Creek page listed Madera, not Harvest.",
        },
        {
          kind: 'p',
          text: 'For other new-home options, see [new construction in the East Valley](/new-construction/).',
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
        { kind: 'h3', text: 'Public amenities' },
        {
          kind: 'p',
          text: "No public amenities inside Harvest were confirmed. Grange Park is not listed on the Town of Queen Creek's official parks page (checked December 7, 2026). The association's April 2021 welcome packet requires a membership fob for clubhouse facilities, including the pavilion and pool, but it does not clearly say whether Grange Park itself is open to the public.",
        },
        { kind: 'h3', text: 'Resident amenities (access with a fob)' },
        {
          kind: 'ul',
          items: [
            "Clubhouse facilities with a pavilion and a pool area. The association's 2021 welcome packet lists pavilion and pool hours of 6 a.m. to 8 p.m. Hours can change.",
            "The association's community page says a proximity card grants access to the pool area. Residents also complete a waiver and an access form before using the clubhouse.",
            "Builder marketing for the Enchantment Series lists a 1.5-acre community lake, a leisure pool, a lap pool and splash pad, two community parks, a children's orchard, bocce courts, ping-pong tables, event lawns and an open-air pavilion. This is builder marketing, not the association's list.",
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
          text: 'The Pulte page lists Queen Creek schools for Harvest, which suggests the Queen Creek Unified School District, but it is builder marketing. Official resources: [Queen Creek Unified School District](https://www.qcusd.org/), its [school information page](https://www.qcusd.org/school-info) and the district\'s [boundary locator](https://www.schoolsitelocator.com/apps/queencreek/). Check an address in the locator and confirm enrollment eligibility with the district.',
        },
        { kind: 'h3', text: 'Schools named by the builder (names only)' },
        {
          kind: 'p',
          text: "Pulte's page lists Queen Creek Elementary School, Newell Barney Middle School and Queen Creek High School for the Enchantment Series. Assignments depend on the exact address and can change.",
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
        { kind: 'h3', text: 'Roads, shopping and airports' },
        {
          kind: 'p',
          text: 'A complete official street-boundary description was not found on the Town of Queen Creek or association pages reviewed on December 7, 2026. Typical driving routes from the clubhouse at 25733 S. Harvest Lake Drive use East Riggs Road and South Rittenhouse Road.',
        },
        {
          kind: 'p',
          text: 'Approximate typical driving times, without live traffic, from 25733 S. Harvest Lake Drive, measured December 7, 2026 (America/Phoenix) with OpenStreetMap routing (OSRM). These are not live Google Maps traffic estimates and will vary with time of day.',
        },
        {
          kind: 'ul',
          items: [
            'Queen Creek Marketplace: about 11 minutes and 5.5 miles, primarily via East Riggs Road and South Ellsworth Road.',
            'SR 24 (Gateway Freeway) in southeast Mesa: about 16 minutes and 9.4 miles, primarily via Combs Road, Gantzel Road and Ironwood Road.',
          ],
        },
        {
          kind: 'p',
          text: "The builder's page also mentions nearby shopping at Queen Creek Marketplace, Queen Creek District and Cornerstone at Queen Creek, and proximity to Downtown Gilbert and Las Colinas Golf Club, without distances.",
        },
      ],
    },
    {
      id: 'favorites',
      jump: 'Local favorites',
      title: 'Local favorites',
      blocks: [
        {
          kind: 'p',
          text: 'All entries are nearby in Queen Creek, not inside Harvest. Distances from Harvest are not stated.',
        },
      ],
      favorites: [
        {
          name: 'Schnepf Farms',
          kind: 'Farm',
          address: '24810 S. Rittenhouse Rd, Queen Creek, AZ 85142',
          url: 'https://www.schnepfchristmas.com/',
          note: 'A farm venue that hosts seasonal events, including the Christmas season event below and the Queen Creek Family Market.',
          locality: 'Queen Creek',
        },
        {
          name: 'Queen Creek Family Market',
          kind: 'Outdoor market',
          address: 'Schnepf Farms, 24810 S. Rittenhouse Rd',
          url: 'https://queencreekfamilymarket.com/',
          note: 'An outdoor market with food trucks, bakers, boutique vendors and kids activities. It says it began in 2017.',
          locality: 'Queen Creek',
        },
        {
          name: 'Horseshoe Park & Equestrian Centre',
          kind: 'Event venue',
          address: '20464 E. Riggs Rd, Queen Creek, AZ 85142',
          url: 'https://queencreekchamber.com/events/queen-creek-cowboy-christmas-trade-days/',
          note: 'A town-area venue that hosts vendor markets and family events. The link is a Chamber event listing.',
          locality: 'Queen Creek',
        },
        {
          name: 'Queen Creek Chamber of Commerce',
          kind: 'Business resource',
          address: '22246 S. Ellsworth Rd, Queen Creek, AZ 85142',
          url: 'https://queencreekchamber.com/',
          note: 'The local business chamber, which lists community events.',
          locality: 'Queen Creek',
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
          text: "No public events inside Harvest were confirmed. The association calendar is behind a resident login. The events below are nearby, outside Harvest, and were read on the organizer's own page on December 7, 2026.",
        },
      ],
      events: [
        {
          name: 'Queen Creek Family Market (outside Harvest)',
          when: 'Saturday, December 12, 2026, 9:00 a.m. to 2:00 p.m.',
          where: 'Schnepf Farms, 24810 S. Rittenhouse Road, Queen Creek, AZ 85142. Outside Harvest.',
          cost: 'Free admission and free parking. Pets are welcome.',
          detail: 'The organizer\'s calendar also lists December 19 and January 9. December 12 is the date the site called "Next Market" on December 7, 2026. Later dates are not listed here until they are the one the organizer marks next.',
          url: 'https://queencreekfamilymarket.com/',
          startDate: '2026-12-12T09:00:00-07:00',
          endDate: '2026-12-12T14:00:00-07:00',
          isFree: true,
          streetAddress: '24810 S. Rittenhouse Road',
          locality: 'Queen Creek',
          postalCode: '85142',
          schemaDescription: 'Outdoor market at Schnepf Farms in Queen Creek, outside Harvest.',
        },
        {
          name: 'Christmas at Schnepf Farms (outside Harvest)',
          when: 'Thursdays to Sundays, November 27 to December 27, 2026, 5:00 to 10:00 p.m. Daily December 21 to 27. Closed December 25, per the organizer\'s schedule.',
          where: 'Schnepf Farms, 24810 S. Rittenhouse Road, Queen Creek, AZ 85142. Outside Harvest.',
          cost: 'Ticketed, $19.95 to $27.95 per person depending on date and time. Ages 2 and under are free. Free parking, per the organizer.',
          detail: 'A seasonal event at Schnepf Farms.',
          url: 'https://www.schnepfchristmas.com/',
          startDate: '2026-11-27T17:00:00-07:00',
          endDate: '2026-12-27T22:00:00-07:00',
          streetAddress: '24810 S. Rittenhouse Road',
          locality: 'Queen Creek',
          postalCode: '85142',
          schemaDescription: 'Ticketed Christmas season event at Schnepf Farms in Queen Creek, outside Harvest.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Where is Harvest Queen Creek?',
      answer: 'In Queen Creek, Arizona 85142. The association lists its community address as 25733 S. Harvest Lake Drive.',
    },
    {
      question: 'Who is behind Harvest?',
      answer: "The landscape planner's project page names Terra West Communities in partnership with Brookfield Residential, with 414 acres and 1,245 lots.",
    },
    {
      question: 'Does Harvest have an HOA?',
      answer: `Yes. Every owner is a member of the Harvest Queen Creek Community Association, managed by AAM, with assessments billed monthly and late after the 15th. The association's public page does not list the regular assessment dollar amount. HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings), showed a master median of $${hoa.median} per month and a range of $${hoa.min} to $${hoa.max} per month. Some gated parcels add a sub-association fee (for example, $${hoa.subExample} per month). Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
    },
    {
      question: 'What amenities does Harvest have?',
      answer:
        "The association lists clubhouse facilities with a pavilion and pool for residents. Grange Park is the community's central park, and the planner describes smaller themed pocket parks. Builder materials list additional features such as a lake and bocce courts.",
    },
    {
      question: "Are Harvest's pool and clubhouse open to the public?",
      answer: 'Not that was confirmed. The association says access uses a fob or proximity card issued to residents.',
    },
    {
      question: 'Is new construction available in Harvest?',
      answer:
        "Pulte lists a Harvest Enchantment Series with a model and prices from $719,990 as of December 7, 2026, per Pulte's official page. Official Queen Creek pages for David Weekley Homes and Lennar did not list an active Harvest collection that day.",
    },
    { question: 'What is the average home price in Harvest?', answer: priceAnswer },
    {
      question: 'What school district is Harvest in?',
      answer:
        "Pulte lists Queen Creek schools for the community. Confirm the district and assigned schools for a specific address with the district's boundary locator.",
    },
  ],
  sources: [
    { label: 'RVi Planning, Harvest Queen Creek', url: 'https://www.rviplanning.com/projects/harvest-queen-creek/' },
    { label: 'Harvest Queen Creek Community Association', url: 'https://www.harvestqueencreek.org/' },
    {
      label: 'Pulte Homes, Harvest Enchantment Series',
      url: 'https://www.pulte.com/homes/arizona/phoenix/queen-creek/harvest-enchantment-series-210900',
    },
    { label: 'Christmas at Schnepf Farms', url: 'https://www.schnepfchristmas.com/' },
    { label: 'Queen Creek Family Market', url: 'https://queencreekfamilymarket.com/' },
    { label: 'Queen Creek Chamber of Commerce', url: 'https://queencreekchamber.com/' },
    { label: 'Queen Creek Unified School District', url: 'https://www.qcusd.org/' },
    { label: 'QCUSD boundary locator', url: 'https://www.schoolsitelocator.com/apps/queencreek/' },
    {
      label: 'Town of Queen Creek parks',
      url: 'https://www.queencreekaz.gov/community/parks-recreation/queen-creek-parks',
    },
    {
      label: 'David Weekley Homes, Queen Creek',
      url: 'https://www.davidweekleyhomes.com/new-homes/az/phoenix/queen-creek',
    },
    { label: 'Lennar, Queen Creek', url: 'https://www.lennar.com/new-homes/arizona/phoenix/queen-creek' },
    {
      label: 'OpenStreetMap routing (OSRM), measured December 7, 2026 from 25733 S. Harvest Lake Drive',
      url: 'https://router.project-osrm.org',
    },
  ],
  related: [
    { href: '/communities/', label: 'All communities' },
    { href: '/communities/queen-creek/', label: 'Queen Creek' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/assumable-mortgages/', label: 'Assumable mortgages' },
  ],
};
