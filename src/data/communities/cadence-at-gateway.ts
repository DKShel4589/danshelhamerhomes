import { ARMLS_SOURCE_LINE, money, moneyCents } from './format';
import type { CommunityGuide, MarketRow } from './types';

const singleFamily: MarketRow = {
  propertyType: 'Single-family',
  closedSales: 58,
  medianSoldPrice: 555_000,
  soldPriceMin: 420_000,
  soldPriceMax: 850_000,
  medianPricePerSqFt: 244.54,
  medianDaysOnMarket: 59.5,
  activeListings: 11,
};

const hoa = { count: 69, published: 237, outlier: 79 };

const priceAnswer = `The median sold price for single-family homes in the 12 months ending December 7, 2026 was ${money(singleFamily.medianSoldPrice)} (range ${money(singleFamily.soldPriceMin)} to ${money(singleFamily.soldPriceMax)}), based on ${singleFamily.closedSales} sales. ${ARMLS_SOURCE_LINE}`;

export const cadenceAtGateway: CommunityGuide = {
  slug: 'cadence-at-gateway',
  name: 'Cadence at Gateway',
  cityName: 'Mesa',
  citySlug: 'mesa',
  cityCrumbLinks: true,
  h1: 'Cadence at Gateway, Mesa, Arizona: A Local Guide',
  title: 'Cadence at Gateway, Mesa AZ: HOA, Homes, Amenities',
  description:
    'What to know about Cadence at Gateway in Mesa, AZ: the HOA and fees, The Square amenities, builders, schools and nearby events, from Dan Shelhamer.',
  intro:
    'Cadence at Gateway is a master-planned community in southeast Mesa, near SR 24 in the Gateway corridor. Its developer describes it as a 460-acre community built around The Square, a resident amenity campus with pools, a fitness center and event spaces. This guide covers what the HOA publishes, which builders built here, nearby schools, and what is and is not open to the public.',
  cardText: 'Master-planned community in southeast Mesa, near SR 24, built around The Square.',
  postalCode: '85212',
  streetAddress: '9760 E. Cadence Parkway',
  officialUrl: 'https://www.cadenceazlife.com/',
  quickFacts: [
    {
      label: 'Location',
      value: 'Southeast Mesa, just off SR 24 at Ellsworth and Ray Roads. The HOA office and The Square are at 9760 E. Cadence Parkway, Mesa, AZ 85212.',
    },
    { label: 'Developer', value: 'Harvard Investments, which describes a 460-acre master-planned community' },
    {
      label: 'HOA',
      value: 'Cadence Homeowners Association, $237 per month per the association, with additional assessments for some benefitted parcels',
    },
    { label: 'Amenities', value: 'The Square and parks are resident amenities, not open to the public' },
    { label: 'Opened', value: 'Public grand opening was October 20, 2018' },
  ],
  market: {
    scope:
      'Closed sales from December 7, 2025 to December 7, 2026, for all Cadence at Gateway parcels in the pull (Phases 1 to 3 and recorded plat designations PPGN Parcels A through W). All 58 closed sales were recorded as single-family homes.',
    rows: [singleFamily],
    sizes: [
      {
        label: 'Homes',
        sqftMin: 1762,
        sqftMax: 3579,
        lotMin: 2100,
        lotMax: 7893,
        acresMin: '0.05',
        acresMax: '0.18',
        yearMin: 2018,
        yearMax: 2024,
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
          text: 'The 2018 opening coverage places Cadence just off SR 24 at Ellsworth and Ray Roads in Mesa. The developer calls it a 460-acre community in the Gateway corridor of the southeast Valley. No official boundary map was found, so none is described here beyond that location.',
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: 'Harvard Investments developed Cadence. A public grand opening took place on October 20, 2018, hosted by builders including David Weekley Homes, Gehan Homes, Lennar and Pulte Homes. A 2019 developer release said the remaining phases were sold to Lennar Homes, Maracay Homes and Toll Brothers. The developer\'s page lists the community as a Golden Nugget Award of Merit winner in 2020.',
        },
        { kind: 'h3', text: 'Layout' },
        {
          kind: 'p',
          text: "The developer describes The Square as the community's center point, with parks, an integrated network of walking and biking paths, and an elementary school within the community.",
        },
        { kind: 'h3', text: 'What makes Cadence distinct' },
        {
          kind: 'ul',
          items: [
            "A single amenity campus, The Square, at the community's center.",
            'Mixed housing types: single-family homes from six builders, multifamily homes by Newport Homes, and a gated single-family rental neighborhood, per the developer.',
            'An elementary school inside the community, part of Queen Creek Unified School District.',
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
        { kind: 'h3', text: 'Builders' },
        {
          kind: 'p',
          text: "The developer's page names these builders of single-family detached homes: David Weekley Homes, Gehan Homes, Lennar, Pulte Homes, Maracay Homes and Toll Brothers. Newport Homes built the multifamily residences, and a gated single-family rental neighborhood is also part of the community.",
        },
        {
          kind: 'p',
          text: 'Builder lot sizes announced during the original sales phases (dated press releases, not current resale data):',
        },
        {
          kind: 'ul',
          items: [
            'Gehan Homes (2018 release): lots 53 feet by 125 feet.',
            'David Weekley Homes (2017 release): lots 58 feet by 125 feet.',
            'Lennar (2019 release): lots from 43 to 63 feet wide by 125 feet deep.',
            'Toll Brothers (2019 release): lots 48 by 125 feet and 58 by 125 feet.',
            'Maracay Homes (2019 release): lots 40 by 105 feet.',
          ],
        },
        {
          kind: 'p',
          text: 'These are announcements from the sales period. Confirm actual lot sizes for any specific home. Homes that closed in the 12 months ending December 7, 2026 were all recorded as single-family (based on information from ARMLS for the period December 7, 2025 through December 7, 2026).',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: `The Cadence Homeowners Association states a monthly assessment of $${hoa.published}, due on the 1st of each month and delinquent after the 15th. The association's Pay Assessment page, checked December 7, 2026, also says benefitted parcels have additional assessments, but it does not publish those extra amounts. The association's 2024 audited financials, when the master assessment was $209 per month, listed additional monthly amounts of $9 for Parcel J (82 units), $25 for Parcel Q (115 units) and $25 for The Annex (135 units). Those 2024 parcel amounts have not been republished for 2026 on the public pages reviewed. The association's managing agent is CCMC. The association says it maintains common areas, walls, landscaping, parks, playground equipment and community amenities. Exterior changes need Design Review Committee approval. Older articles quote a much lower fee from 2018. Use the association's current master figure of $${hoa.published}.`,
        },
        {
          kind: 'p',
          text: `HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings, including closed sales in that period and active listings as of December 7, 2026), typically showed ${moneyCents(hoa.published)} per month, matching the association's published assessment. A small number of those listings reported ${moneyCents(hoa.outlier)} per month. This page does not treat ${moneyCents(hoa.outlier)} as the typical assessment, and it does not explain those lower figures. ${ARMLS_SOURCE_LINE} Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
        },
        {
          kind: 'p',
          text: 'Association office: 9760 E. Cadence Parkway; (480) 758-4045; office hours listed as Monday and Wednesday 8 a.m. to 3 p.m. and Tuesday, Thursday and Friday 10 a.m. to 5 p.m.',
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: "As of December 7, 2026, the developer's page states that each neighborhood sold out well before schedule. No official builder sales page advertising new homes inside Cadence at Gateway was found that day. Homes here would be resales unless a builder later announces otherwise. For current new-home options nearby, see [new construction in the East Valley](/new-construction/).",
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
          text: 'No public amenities inside Cadence were confirmed. The Square, the parks and the courts are managed by the HOA for residents. See local favorites and events for public places nearby.',
        },
        { kind: 'h3', text: 'Resident-only amenities (access requires an amenity card)' },
        {
          kind: 'p',
          text: "Per the association's amenities page and the developer:",
        },
        {
          kind: 'ul',
          items: [
            'Pools and spa: a play pool with slides (slides open Memorial Day to Labor Day), a lap pool and a spa, open 5 a.m. to 10 p.m.',
            'MOTO Fitness Center (5 a.m. to 10 p.m.), including a spin room.',
            'Flourish Community Center, Game On game room, STIR lounge (8 a.m. to 10 p.m.) and MIX Event Center (rentable, 8 a.m. to 10 p.m.).',
            'Parks and sports courts (6 a.m. to 10 p.m.), including a dog park and courts for basketball, volleyball and tennis. The developer says there are 13 parks. The HOA amenities page says six, with more planned.',
            'An amenity card requires homeowner verification (title, settlement statement or warranty deed) and liability waivers. Guests need waivers too.',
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
          text: "Silver Valley Elementary, inside Cadence, is a Queen Creek Unified School District school. The district's school page says it serves preschool to sixth grade, opened for the 2019 to 2020 school year, and the school is at 9737 E. Toledo Avenue, Mesa, AZ 85212. Official resources: [Queen Creek Unified School District](https://www.qcusd.org/) and [Silver Valley Elementary](https://sve.qcusd.org/). Confirm which district and which schools serve a specific address, and confirm enrollment eligibility with the district.",
        },
        { kind: 'h3', text: 'Nearby schools' },
        {
          kind: 'p',
          text: "The developer's page mentions a high school across the street from the community without naming it. Queen Creek Unified's Eastmark High School is at 9560 E. Ray Road. Confirm with QCUSD which schools serve a specific address. [Eastmark High School](https://ehs.qcusd.org/).",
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
        { kind: 'h3', text: 'Roads and highways' },
        {
          kind: 'p',
          text: 'The developer places Cadence in the Gateway corridor, with access to SR 24 and its surrounding employment. The Square is at 9760 E. Cadence Parkway. Nearby freeway access includes SR 24 (Gateway Freeway) and Loop 202 (Santan Freeway).',
        },
        { kind: 'h3', text: 'Employment and airports' },
        {
          kind: 'p',
          text: 'Approximate typical driving times, without live traffic, from 9760 E. Cadence Parkway, measured December 7, 2026 (America/Phoenix) with OpenStreetMap routing (OSRM). These are not live Google Maps traffic estimates and will vary with time of day.',
        },
        {
          kind: 'ul',
          items: [
            'SR 24 (Gateway Freeway) in southeast Mesa: about 9 minutes and 4.7 miles.',
            'Phoenix-Mesa Gateway Airport area (Sossaman Road): about 11 minutes and 5.4 miles, primarily via Ray Road and Sossaman Road.',
          ],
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
          text: 'Cadence is a newer community with limited public businesses of its own that could be confirmed, so this list focuses on public places nearby. All three are outside Cadence.',
        },
      ],
      favorites: [
        {
          name: 'Eastmark Farmers Market',
          kind: 'Weekly market',
          address: 'Eastmark Great Park parking lot, 5100 S. Eastmark Pkwy, Mesa',
          url: 'https://www.eastmarkmarketaz.com/',
          note: 'A Saturday morning market in the neighboring Eastmark community.',
          locality: 'Mesa',
        },
        {
          name: 'Gateway Library',
          kind: 'Public library',
          address: '5036 S. Eastmark Pkwy, Mesa',
          url: 'https://www.mesalibrary.org/about/hours-and-locations',
          note: 'A Mesa Public Library branch in Eastmark.',
          locality: 'Mesa',
        },
        {
          name: 'Vertuccio Farms',
          kind: 'Farm',
          address: '4011 S. Power Rd, Mesa, AZ 85212',
          url: 'https://vertucciofarms.com/',
          note: 'A farm in southeast Mesa that runs seasonal events, including the Christmas Fest listed under events.',
          locality: 'Mesa',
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
          text: "No public events inside Cadence were confirmed. The Cadence HOA calendar lists mostly room rentals, fitness classes and resident activities, so none are published here. The events below are nearby, outside Cadence, and were read on the organizer's own page on December 7, 2026. See the [Eastmark guide](/communities/eastmark/) for events inside Eastmark.",
        },
      ],
      events: [
        {
          name: 'Vertuccio Farms Christmas Fest (outside Cadence)',
          when: 'Nightly December 4 to 23, 2026. Gates open 5:30 p.m. Closes 9:30 p.m. Sunday to Thursday and 10:00 p.m. Friday and Saturday.',
          where: 'Vertuccio Farms, 4011 S. Power Road, Mesa, AZ 85212. Outside Cadence.',
          cost: '$15 per person at the organizer\'s listed price. Discounts for military and first responders ($3 off) and for ages 65 and older ($2 off) at the gate with ID. Leashed, friendly dogs are allowed.',
          detail: 'Santa pictures are listed for December 4 to 6, 11 to 13 and 18 to 23.',
          url: 'https://vertucciofarms.com/events/vertuccio-farms-christmas-fest/',
          startDate: '2026-12-04T17:30:00-07:00',
          endDate: '2026-12-23T22:00:00-07:00',
          offerPrice: '15',
          streetAddress: '4011 S. Power Road',
          locality: 'Mesa',
          postalCode: '85212',
          schemaDescription: 'Seasonal Christmas event at Vertuccio Farms in southeast Mesa, outside Cadence at Gateway.',
        },
        {
          name: 'Eastmark Farmers Market (outside Cadence)',
          when: 'Saturdays, 8:00 a.m. to noon.',
          where: 'Great Park parking lot, just south of Gateway Library, Eastmark, Mesa. Outside Cadence.',
          cost: "Not stated on the organizer's pages.",
          detail: 'A Saturday morning market in neighboring Eastmark.',
          url: 'https://www.eastmarkmarketaz.com/',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Where is Cadence at Gateway?',
      answer:
        'In southeast Mesa, just off SR 24 at Ellsworth and Ray Roads. The HOA office and The Square are at 9760 E. Cadence Parkway, Mesa, AZ 85212.',
    },
    {
      question: 'Does Cadence at Gateway have an HOA?',
      answer: `Yes. The Cadence Homeowners Association states a $${hoa.published} monthly assessment, due on the 1st and delinquent after the 15th, and says benefitted parcels have additional assessments. HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoa.count} listings), typically showed ${moneyCents(hoa.published)} per month, matching that official figure. A small number of those listings reported ${moneyCents(hoa.outlier)} per month. This page does not treat ${moneyCents(hoa.outlier)} as the typical assessment. The public pages reviewed on December 7, 2026 do not list the current additional amounts for benefitted parcels. Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
    },
    {
      question: 'What amenities does Cadence at Gateway have?',
      answer:
        'The Square includes pools, a spa, a fitness center, a community center, a game room, a lounge and an event center, plus parks, courts and a dog park. These are HOA amenities for residents with an amenity card.',
    },
    {
      question: 'Who built the homes in Cadence at Gateway?',
      answer:
        'The developer lists David Weekley Homes, Gehan Homes, Lennar, Pulte Homes, Maracay Homes and Toll Brothers for single-family homes, with Newport Homes for multifamily.',
    },
    {
      question: 'Is new construction available in Cadence at Gateway?',
      answer:
        "As of December 7, 2026, the developer's page states that each neighborhood sold out well before schedule, and no official builder sales page advertising new Cadence homes was found. Homes here would be resales unless a builder later announces otherwise.",
    },
    {
      question: 'What school district is Cadence at Gateway in?',
      answer:
        'Silver Valley Elementary, inside the community, is part of Queen Creek Unified School District. Confirm the district and assigned schools for a specific address.',
    },
    {
      question: "Are Cadence at Gateway's pools open to the public?",
      answer: 'No. Access requires a homeowner amenity card, and guests use the amenities with a resident.',
    },
    { question: 'What is the average home price in Cadence at Gateway?', answer: priceAnswer },
  ],
  sources: [
    { label: 'Harvard Investments, Cadence at Gateway', url: 'https://harvardinvestments.com/assets/cadence-at-gateway/' },
    {
      label: 'AZ Big Media, Cadence at Gateway ready to open, October 19, 2018',
      url: 'https://azbigmedia.com/real-estate/cadence-at-gateway-ready-to-open-to-public/',
    },
    { label: 'Cadence HOA', url: 'https://www.cadenceazlife.com/' },
    { label: 'Cadence HOA Pay Assessment', url: 'https://www.cadenceazlife.com/assessment/' },
    { label: 'Silver Valley Elementary', url: 'https://sve.qcusd.org/our-school' },
    { label: 'Queen Creek Unified School District', url: 'https://www.qcusd.org/' },
    { label: 'Eastmark High School', url: 'https://ehs.qcusd.org/' },
    { label: 'Eastmark Farmers Market', url: 'https://www.eastmarkmarketaz.com/' },
    { label: 'Mesa Public Library hours', url: 'https://www.mesalibrary.org/about/hours-and-locations' },
    { label: 'Vertuccio Farms Christmas Fest', url: 'https://vertucciofarms.com/events/vertuccio-farms-christmas-fest/' },
    {
      label: 'Cadence Homeowners Association 2024 audited financial statements',
      url: 'https://www.cadenceazlife.com/editor_upload/File/End%20of%20Year%20Financial%20Statements/2024%20Audit.pdf',
    },
    {
      label: 'OpenStreetMap routing (OSRM), measured December 7, 2026 from 9760 E. Cadence Parkway',
      url: 'https://router.project-osrm.org',
    },
  ],
  related: [
    { href: '/communities/mesa/', label: 'Mesa communities' },
    { href: '/communities/', label: 'All communities' },
    { href: '/communities/eastmark/', label: 'Eastmark' },
    { href: '/communities/las-sendas/', label: 'Las Sendas' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/assumable-mortgages/', label: 'Assumable mortgages' },
  ],
};
