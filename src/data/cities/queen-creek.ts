import type { CityHub } from './types';

const censusQuickFacts = 'https://www.census.gov/quickfacts/queencreektownarizona';
const gazetteer2025 =
  'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_gaz_place_04.txt';
const townAbout = 'https://www.queencreekaz.gov/residents/about-queen-creek';
const doILive = 'https://www.queencreekaz.gov/residents/do-i-live-in-qc';
const annexations = 'https://www.queencreekaz.gov/community/annexations';
const utilityExchange = 'https://www.queencreekaz.gov/government/utilities/utility-exchange';
const noise = 'https://www.queencreekaz.gov/government/development-services/code-compliance-neighborhood-preservation/noise-issues';
const gatewayRelations = 'https://gatewayairport.com/communityrelations';
const alucp = 'https://www.gatewayairport.com/wp-content/uploads/2026/06/airport-land-use-compatibility-plan-update.pdf';
const shea =
  'https://www.sheahomes.com/new-homes/arizona/phoenix-area/queen-creek/encanterra-a-trilogy-resort-community';
const roseLaw = 'https://roselawgroupreporter.com/2019/10/queen-creek-town-council-approves-encanterra-annexation/';
const ktar = 'https://ktar.com/arizona-news/queen-creek-approves-annexation-of-encanterra-resort-community';
const servicesDate =
  'https://santanvalley.com/news/santanvalleynews/san-tan-valley-news/no-encanterra-is-not-part-of-queen-creek';
const supremeCourt = 'https://www.azcourts.gov/Portals/0/21/MinutesCurrent/Floating%20PR_Minutes_082520.pdf';
const hopa = 'https://www.hud.gov/sites/documents/fheo_booklet_eng.pdf';
const trilogyLife = 'https://www.mytrilogylife.com/encanterra/';
const trilogyClubs = 'https://www.mytrilogylife.com/encanterra/member-led-clubs/';
const sheaNovember =
  'https://www.sheapreferred.com/november-2026-events-at-encanterra-your-guide-to-whats-happening-this-month/';
const sheaOctober =
  'https://www.sheapreferred.com/encanterra-events-whats-happening-for-members-their-guests-this-october-2026/';
const memberEvents = 'https://members.mytrilogylife.com/events';

export const queenCreek: CityHub = {
  slug: 'queen-creek',
  name: 'Queen Creek',
  title: 'Queen Creek, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Queen Creek, Arizona: town limits, Maricopa and Pinal counties, Harvest, and Encanterra, from Dan Shelhamer.',
  intro: [
    'Queen Creek is a town on the southeast side of the Valley, in Maricopa County and Pinal County. I work with buyers and sellers here.',
    'This page is the short version. The Harvest guide and the Queen Creek what\'s-coming page go into those pieces.',
  ],
  updatedLabel: 'December 10, 2026',
  stats: [
    {
      label: 'Population',
      value: '89,770',
      sources: [
        {
          label: 'U.S. Census Bureau QuickFacts, July 1, 2025 estimate (Vintage 2025)',
          url: censusQuickFacts,
        },
      ],
    },
    {
      label: 'Land area',
      value:
        '42.039 square miles in the Census Bureau 2025 Gazetteer. QuickFacts still lists 40.32 square miles for 2020.',
      sources: [
        { label: 'U.S. Census Bureau 2025 Gazetteer, Queen Creek town', url: gazetteer2025 },
        { label: 'U.S. Census Bureau QuickFacts, land area in 2020', url: censusQuickFacts },
      ],
    },
    {
      label: 'Incorporated',
      value: 'September 5, 1989',
      figure: '1989',
      support: 'September 5, 1989',
      sources: [{ label: 'Town of Queen Creek, About Queen Creek', url: townAbout }],
    },
    {
      label: 'Counties',
      value: 'Maricopa County and Pinal County. The town limits are in both counties.',
      figure: '2',
      support: 'Maricopa and Pinal. The town limits are in both counties.',
      sources: [{ label: 'Town of Queen Creek, About Queen Creek', url: townAbout }],
    },
  ],
  topics: [
    {
      title: 'Town limits and ZIP codes',
      paragraphs: [
        'The town limits and a Queen Creek mailing address are two different things. The town says it often hears from people in unincorporated Pinal County and Maricopa County who use a Queen Creek mailing address and expect town water, sewer, trash, library, police, or fire service. The town says it generally provides those services inside the incorporated limits.',
        'The town says ZIP codes are drawn for mail delivery, and they do not always follow the incorporated boundary. Homes in 85212 and 85143 may have a mailing address that says Queen Creek even though those ZIP codes are outside the town limits. The town also says its water service area and its planning area extend past the incorporated boundary.',
      ],
      confirm:
        'Confirm the specific address on the town\'s incorporated-boundary map, or call the town at 480-358-3000. A ZIP code is the wrong test.',
      sources: [{ label: 'Town of Queen Creek, Do I live in QC?', url: doILive }],
    },
    {
      title: 'Maricopa County and Pinal County',
      paragraphs: [
        'The town\'s about page says Queen Creek is located in Maricopa County and Pinal County. A home inside the town can still be in either county. The town\'s annexation page says annexation does not change the county a property is in.',
        'Encanterra is in the Pinal County part of town. Shea Homes directs property tax questions for that community to the Pinal County Assessor.',
      ],
      confirm:
        'Confirm the county for the specific parcel. The tax bill follows the parcel, and the town limits cover both counties.',
      sources: [
        { label: 'Town of Queen Creek, About Queen Creek', url: townAbout },
        { label: 'Town of Queen Creek, Annexations', url: annexations },
        { label: 'Shea Homes, Encanterra', url: shea },
      ],
    },
    {
      title: 'HOAs',
      paragraphs: [
        'Queen Creek is not one homeowners association. Harvest has the Harvest Queen Creek Community Association. Encanterra has the Encanterra Community Association, and Shea Homes says to ask a community representative for the dues and details. I do not have a townwide dues number.',
      ],
      confirm:
        'Read the resale documents for the specific home. Confirm the association, the current dues, and any extra assessment.',
      sources: [
        { label: 'Harvest Queen Creek guide on this site', url: '/communities/harvest-queen-creek/' },
        { label: 'Shea Homes, Encanterra', url: shea },
      ],
    },
    {
      title: 'Phoenix-Mesa Gateway Airport',
      paragraphs: [
        'The town\'s about page says Queen Creek is within 10 minutes of Phoenix-Mesa Gateway Airport. The airport\'s 2017 land use compatibility plan lists the Town of Queen Creek among the local governments that have land inside the airport planning area. That is not a statement that every house in town sits under a flight path or inside a noise contour.',
        'The town noise ordinance exempts aircraft noise and points those questions to Phoenix-Mesa Gateway Airport. The airport says Arizona law uses the traffic pattern airspace map and the 60 DNL noise contour for public airport disclosure, and that overflights can be a concern even outside the noise contours.',
      ],
      confirm:
        'Check the specific address on the public airport disclosure map before you treat a flight path as a fact about that house.',
      sources: [
        { label: 'Town of Queen Creek, About Queen Creek', url: townAbout },
        { label: 'Phoenix-Mesa Gateway Airport, 2017 Airport Land Use Compatibility Plan', url: alucp },
        { label: 'Town of Queen Creek, Noise Issues', url: noise },
        { label: 'Phoenix-Mesa Gateway Airport, Community Relations', url: gatewayRelations },
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Queen Creek',
      guides: [
        {
          name: 'Harvest',
          href: '/communities/harvest-queen-creek/',
          hook: 'Master-planned community built around Grange Park. The guide covers the HOA, resident amenities, and builder information.',
        },
        {
          name: "Queen Creek: what's coming",
          href: '/east-valley/queen-creek/whats-coming/',
          hook: 'Projects from Town agendas and packets, with the case status and the date I last checked.',
        },
      ],
    },
  ],
  neighborhoods: [
    {
      id: 'encanterra',
      name: 'Encanterra',
      kicker: 'Queen Creek neighborhood',
      paragraphs: [
        'Encanterra is a neighborhood in the Town of Queen Creek, in the Pinal County part of town. Property taxes are billed by Pinal County. Shea Homes directs property tax questions to the Pinal County Assessor, and the town\'s annexation page says annexation does not change the county.',
        'The Town Council adopted Ordinance No. 712-19 on October 16, 2019, annexing about 755 acres along Combs Road and Gantzel Road, including Encanterra. Town services began December 19, 2019. On August 25, 2020, the Arizona Supreme Court denied review of the residents\' challenge, CV-20-0076-PR.',
        'Shea Homes builds Encanterra and markets it as a Trilogy resort community. Shea calls it a partial 55+ resort community: select neighborhoods are 55+, and the community also has homes for all ages. Shea describes a gated entry, two clubs named La Casa and The Algarve, restaurants, event spaces, pools, a spa, sports courts including pickleball, and a championship 18-hole golf course. Shea says La Casa is about 60,000 square feet of indoor and outdoor space, and The Algarve is 8,000 square feet.',
        'The association on Shea\'s page is the Encanterra Community Association. Shea says to ask a community representative for the dues and details. The sales office listed on that page is 1035 East Combs Road, Queen Creek, AZ 85140.',
        'The town\'s utility page places Encanterra south of Combs Road and east of Gantzel Road and says the town is the wastewater provider there. Where a section is age-restricted, that rule belongs to the section, not to the town. Under the federal Housing for Older Persons Act, a 55+ community generally has to keep at least 80 percent of occupied units with one resident who is 55 or older, and it has to follow its own verification policy.',
      ],
      social: {
        title: 'Social life',
        paragraphs: [
          'When buyers ask what people do here, I start with the club. Every owner in Encanterra is a social member, with the option to upgrade to a golf membership. Non-resident memberships are not currently being accepted.',
          'La Casa and The Algarve are the two clubs. They have Palma Kitchen & Tap, the Bodega wine bar, the Mallorca Events Center, La Cocina demo kitchen, the Santorini art studio, Alvea Spa, pools, pickleball and tennis courts, and the 18-hole golf course.',
          'Members run more than 60 interest clubs, and many of those club events run weekly.',
        ],
        list: [
          'Putters',
          'Pickleball',
          'Tennis',
          'Bocce',
          'Hiking',
          'Walking',
          'Cornhole',
          'Bridge',
          'Mahjong',
          'Poker',
          'Book club',
          'Writers',
          'Photography',
          'Pottery',
          'Quilting',
          'Chorale',
          'Culinary',
          'Car club',
          'RVers',
          'Cruising',
          'Veterans',
          'Dog lovers',
          'Community service league',
          "Men's and ladies' nights out",
        ],
        closing:
          'Recent lifestyle-team calendars also included Boozy Bunco, jukebox bingo, karaoke, Name That Tune, comedy night, the Encanterra Encore Series with resident performers, cooking demos, paint and sip, wine tastings, a floating sound bath, yoga, and group hikes. Holiday and family events on those calendars included a Turkey Trot, a members\' Friendsgiving, and a Grandparents\' Day pool party. I treat those as examples. The calendar changes. Most events are open to members and their guests, and many are complimentary. Members register through the member portal, and the full calendar is behind that login.',
      },
      after: [
        'My parents and my in-laws both live in Encanterra, so I spend a lot of time out there with my family, and I golf the course often.',
      ],
      confirm:
        'Ask whether the home is in an all-ages section or a 55+ section, and get the current Encanterra Community Association dues and rules. Shea says to ask a community representative for those details.',
      sources: [
        { label: 'Shea Homes, Encanterra', url: shea },
        { label: 'Rose Law Group Reporter, October 16, 2019 town release (about 755 acres)', url: roseLaw },
        { label: 'KTAR, council approval of the Encanterra annexation', url: ktar },
        {
          label: 'Town email, as published by SanTanValley.com, services effective December 19, 2019',
          url: servicesDate,
        },
        {
          label: 'Arizona Supreme Court minutes, August 25, 2020, CV-20-0076-PR',
          url: supremeCourt,
        },
        { label: 'Town of Queen Creek, Annexations', url: annexations },
        { label: 'Town of Queen Creek, Utility Services Exchange', url: utilityExchange },
        { label: 'HUD, Fair Housing: Equal Opportunity for All (Housing for Older Persons)', url: hopa },
        { label: 'MyTrilogyLife, Encanterra', url: trilogyLife },
        { label: 'MyTrilogyLife, member-led clubs', url: trilogyClubs },
        { label: 'Shea Preferred, November 2026 events roundup', url: sheaNovember },
        { label: 'Shea Preferred, October 2026 events roundup', url: sheaOctober },
        { label: 'Encanterra member portal, events', url: memberEvents },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The town\'s about page says Queen Creek incorporated on September 5, 1989, and that the town grew out of an agricultural community. Before the name Queen Creek, the area was known as Rittenhouse. The page says the name changed as the railroad stop mattered less.',
      'The same page puts the town in Maricopa County and Pinal County, within 10 minutes of Phoenix-Mesa Gateway Airport and 45 minutes of Sky Harbor. It describes the borders as Mesa on the north, Gilbert on the west, Apache Junction on the northeast, the Town of Florence planning area on the southeast, unincorporated Pinal County and San Tan Valley on the east, and San Tan Mountain Regional Park on the south. The town says that park is 10,200 acres and is managed by Maricopa County.',
      'The about page says the population was just over 2,500 in 1990, and it gives a town estimate of 83,700 in 2024. The Census Bureau\'s July 1, 2025 estimate is 89,770. Those are different vintages. The stat card uses the Census figure.',
    ],
    sources: [
      { label: 'Town of Queen Creek, About Queen Creek', url: townAbout },
      { label: 'U.S. Census Bureau QuickFacts, July 1, 2025 estimate (Vintage 2025)', url: censusQuickFacts },
    ],
  },
  areas: [
    {
      name: 'North and west',
      text: 'The town\'s about page says Queen Creek is bordered on the north by Mesa and on the west by Gilbert.',
      sources: [{ label: 'Town of Queen Creek, About Queen Creek', url: townAbout }],
    },
    {
      name: 'East, toward San Tan Valley',
      text: 'The about page says the east side is bordered by unincorporated Pinal County and San Tan Valley. A Queen Creek mailing address on that side can still be outside the town. The Do I live in QC page is the town\'s explanation.',
      sources: [
        { label: 'Town of Queen Creek, About Queen Creek', url: townAbout },
        { label: 'Town of Queen Creek, Do I live in QC?', url: doILive },
      ],
    },
    {
      name: 'South, San Tan Mountain Regional Park',
      text: 'The about page says the south side is bordered by San Tan Mountain Regional Park, a 10,200-acre park managed by Maricopa County. The park is public. It is not an amenity of a neighborhood.',
      sources: [{ label: 'Town of Queen Creek, About Queen Creek', url: townAbout }],
    },
    {
      name: 'Combs Road and Gantzel Road',
      text: 'Encanterra sits along Combs Road and Gantzel Road, in the Pinal County part of town. The 2019 annexation covered about 755 acres there. The town\'s utility page describes the same area as south of Combs Road and east of Gantzel Road.',
      sources: [
        { label: 'Rose Law Group Reporter, October 16, 2019 town release', url: roseLaw },
        { label: 'Town of Queen Creek, Utility Services Exchange', url: utilityExchange },
      ],
    },
  ],
  faqs: [
    {
      question: 'When was Queen Creek incorporated?',
      answer:
        'September 5, 1989. That date is on the Town of Queen Creek about page.',
    },
    {
      question: 'Is Queen Creek in Maricopa County or Pinal County?',
      answer:
        'Both. The town\'s about page says Queen Creek is located in Maricopa County and Pinal County. Annexation does not change the county a property is in. Confirm the county for the specific parcel.',
    },
    {
      question: 'Does a Queen Creek address mean the home is inside the town?',
      answer:
        'No. The town says ZIP codes are for mail delivery and do not always match the incorporated limits. Homes in ZIP codes 85212 and 85143 may show Queen Creek on a mailing address and still sit outside the town. Confirm the address on the town\'s boundary map, or call 480-358-3000.',
    },
    {
      question: 'What is Encanterra?',
      answer:
        'Encanterra is a neighborhood in the Town of Queen Creek, in the Pinal County part of town. Shea Homes builds it as a Trilogy resort community. The Town Council annexed it in 2019 under Ordinance No. 712-19, about 755 acres along Combs Road and Gantzel Road. Town services began December 19, 2019. Property taxes are billed by Pinal County.',
    },
    {
      question: 'Is Encanterra a 55+ community?',
      answer:
        'Shea Homes calls it a partial 55+ resort community. Select neighborhoods are 55+, and the community also has homes for all ages. An age rule belongs to that section. Under the federal Housing for Older Persons Act, a 55+ community generally has to keep at least 80 percent of occupied units with one resident who is 55 or older, and it has to follow its own verification policy. Read that policy before you buy.',
    },
    {
      question: 'Are Queen Creek homes under Phoenix-Mesa Gateway flight paths?',
      answer:
        'It depends on the address. The town says it is within 10 minutes of the airport, and the airport\'s 2017 land use plan lists the Town of Queen Creek among governments with land inside the airport planning area. That does not place every house inside a noise contour. Aircraft noise is exempt from the town noise ordinance. Check the address on the public airport disclosure map.',
    },
  ],
  bibliography: [
    { label: 'U.S. Census Bureau QuickFacts, Queen Creek town, Arizona', url: censusQuickFacts },
    { label: 'U.S. Census Bureau 2025 Gazetteer, Arizona places', url: gazetteer2025 },
    { label: 'Town of Queen Creek, About Queen Creek', url: townAbout },
    { label: 'Town of Queen Creek, Do I live in QC?', url: doILive },
    { label: 'Town of Queen Creek, Annexations', url: annexations },
    { label: 'Town of Queen Creek, Utility Services Exchange', url: utilityExchange },
    { label: 'Town of Queen Creek, Noise Issues', url: noise },
    { label: 'Phoenix-Mesa Gateway Airport, Community Relations', url: gatewayRelations },
    { label: 'Phoenix-Mesa Gateway Airport, 2017 Airport Land Use Compatibility Plan', url: alucp },
    { label: 'Shea Homes, Encanterra', url: shea },
    { label: 'Rose Law Group Reporter, October 16, 2019 annexation', url: roseLaw },
    { label: 'KTAR, October 21, 2019 annexation report', url: ktar },
    { label: 'SanTanValley.com, town email on December 19, 2019 services', url: servicesDate },
    { label: 'Arizona Supreme Court minutes, August 25, 2020', url: supremeCourt },
    { label: 'HUD, Housing for Older Persons', url: hopa },
  ],
  otherCities: [
    { name: 'Mesa', href: '/communities/mesa/' },
    { name: 'Gilbert', href: '/communities/gilbert/' },
    { name: 'Chandler', href: '/communities/chandler/' },
    { name: 'Apache Junction', href: '/communities/apache-junction/' },
    { name: 'Scottsdale', href: '/communities/scottsdale/' },
    { name: 'San Tan Valley', href: '/communities/san-tan-valley/' },
    { name: 'Surprise', href: '/communities/surprise/' },
    { name: 'Goodyear', href: '/communities/goodyear/' },
  ],
  place: {
    foundingDate: '1989-09-05',
    containedIn: ['Maricopa County', 'Pinal County'],
  },
};
