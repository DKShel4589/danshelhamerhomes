import { ARMLS_SOURCE_LINE, money, moneyCents } from './format';
import type { CommunityGuide, MarketRow } from './types';

const singleFamily: MarketRow = {
  propertyType: 'Single-family',
  closedSales: 32,
  medianSoldPrice: 1_000_000,
  soldPriceMin: 478_500,
  soldPriceMax: 1_750_000,
  medianPricePerSqFt: 298.88,
  medianDaysOnMarket: 48.5,
  activeListings: 9,
};

const hoa = {
  count: 7,
  quarterMin: 734.25,
  quarterMax: 777.3,
  monthMin: 244.75,
  monthMedian: 259.1,
  monthMax: 263.09,
  medianQuarter: 777.3,
};

const priceAnswer = `The median sold price in the 12 months ending December 7, 2026 was ${money(singleFamily.medianSoldPrice)} (range ${money(singleFamily.soldPriceMin)} to ${money(singleFamily.soldPriceMax)}), based on ${singleFamily.closedSales} single-family sales. This is a small sample, so the median can move with a few transactions. ${ARMLS_SOURCE_LINE}`;

export const agritopia: CommunityGuide = {
  slug: 'agritopia',
  name: 'Agritopia',
  cityName: 'Gilbert',
  citySlug: 'gilbert',
  cityCrumbLinks: false,
  h1: 'Agritopia, Gilbert, Arizona: A Local Guide',
  title: 'Agritopia, Gilbert AZ: Homes and Events | Dan Shelhamer',
  description:
    'A local guide to Agritopia in Gilbert, AZ: the urban farm, public and resident amenities, schools, restaurants and upcoming events, from Dan Shelhamer.',
  intro:
    "Agritopia is a planned neighborhood in Gilbert built around a working urban farm that traces back to the Johnston family's farmland. Homes, a farm store, a coffee shop, restaurants and a mixed-use district sit within walking distance of each other. This guide explains who runs what, which parts are open to everyone, what is resident-only, nearby schools, and public events.",
  cardText: 'A planned neighborhood in Gilbert built around a working urban farm on the Johnston family\'s former farmland.',
  postalCode: '85296',
  streetAddress: '3000 E. Ray Road',
  officialUrl: 'https://www.agritopia.com/',
  quickFacts: [
    { label: 'Location', value: 'Northwest corner of Higley and Ray Roads, Gilbert, ZIP 85296' },
    { label: 'Type', value: 'Master-planned community on a 160-acre site, with an organic farm' },
    { label: 'Origin', value: "The Johnston family's farmland, with planning beginning in 2000" },
    { label: 'HOA', value: "Yes. Agritopia Residential Neighborhood Owners' Association, managed by AAM" },
  ],
  market: {
    scope:
      'Closed sales from December 7, 2025 to December 7, 2026, for all Agritopia phases plus The Cottages at Agritopia. This is a small sample (32 sales), so the median can move with a few transactions.',
    rows: [singleFamily],
    sizes: [
      {
        label: 'Homes',
        sqftMin: 1321,
        sqftMax: 5979,
        lotMin: 2620,
        lotMax: 10944,
        acresMin: '0.06',
        acresMax: '0.25',
        yearMin: 2002,
        yearMax: 2008,
      },
    ],
    notes: ['All recorded sales in this pull were single-family, including sales in The Cottages at Agritopia.'],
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
          text: 'Agritopia says it is located at the northwest corner of Higley and Ray Roads in Gilbert, Arizona. The farm and restaurant district uses addresses on East Ray Road (3000 E. Ray Road), and the Epicenter mixed-use area is at 3150 E. Ray Road. The community publishes a [map PDF](https://www.agritopia.com/map). A written boundary description beyond that corner is not stated in the sources reviewed, so none is given here.',
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: "Agritopia's website says the land was originally homesteaded by the Reber family. In 1960, Jim and Virginia Johnston bought the farm, where they grew cotton and wheat. As Gilbert's growth reached the property in the late 1990s, the Johnston family looked for ways to preserve the land. In 2000, Joe Johnston worked with a land planner, landscape architects, the Town of Gilbert and developers on a plan for a village built around the farm. The site marks its founding as 2003. Wikipedia says ground was broken for home construction that year.",
        },
        { kind: 'h3', text: 'Layout' },
        {
          kind: 'p',
          text: "The Agritopia owners' association site describes meandering walking paths that link parks, a community center and the farm district. Agritopia's directory says Joe's Farm Grill occupies the original Johnston family home.",
        },
        { kind: 'h3', text: 'What makes Agritopia distinct' },
        {
          kind: 'ul',
          items: [
            'A working farm inside the neighborhood. Over 11 acres of the 160-acre site are certified organic farmland, run through the Agritopia Farm.',
            "The Arizona Urban Agriculture Foundation, established by the Johnston family in 2015, runs educational programs and the farm's community garden.",
            'A mixed-use district: Barnone (a craft community), The Coffee Shop, Joe\'s Farm Grill, and Epicenter, a mixed-use development of nearly 20 acres with shops, restaurants and a fitness studio.',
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
          text: 'Closed sales in the 12 months ending December 7, 2026 were all recorded as single-family homes, including sales in The Cottages at Agritopia (based on information from ARMLS for the period December 7, 2025 through December 7, 2026).',
        },
        {
          kind: 'p',
          text: 'Wikipedia reports 452 lots with single-family homes, cottages and bungalows, built from 2003 onward. The year-built range in this 12-month ARMLS sample (2002 to 2008) differs from that Wikipedia note. The 452-lot count is not confirmed by the sales pull, which covers sales rather than a total lot count.',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: "The Agritopia Residential Neighborhood Owners' Association is managed by AAM. Its website says assessments are due quarterly on January 1, April 1, July 1 and October 1 and that all new construction and exterior changes need Architectural Review Committee approval. A late fee of $15.00 is assessed if no payment is received by the 30th of the month the assessment is due. The public community-information page does not publish the regular assessment dollar amount (checked December 7, 2026). The association website shows a 2017 footer, so it may not be fully current.",
        },
        {
          kind: 'p',
          text: `HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026, are based on only ${hoa.count} listings, so this is a small sample. Those listings showed quarterly assessments from ${moneyCents(hoa.quarterMin)} to ${moneyCents(hoa.quarterMax)}, which include a master and neighborhood structure (for example, a primary assessment of about $693 per quarter plus a master assessment of about $84.30 per quarter, or a unified quarterly assessment of ${moneyCents(hoa.medianQuarter)}). The monthly equivalent range was ${moneyCents(hoa.monthMin)} to ${moneyCents(hoa.monthMax)}, with a median of ${moneyCents(hoa.monthMedian)} per month (${moneyCents(hoa.medianQuarter)} per quarter). ${ARMLS_SOURCE_LINE} Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
        },
        {
          kind: 'p',
          text: 'The community also contains commercial and mixed-use areas (the farm, Barnone, Epicenter) that are not part of the residential association.',
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: "As of December 7, 2026, Agritopia's official pages do not advertise new homes or lots for sale. Epicenter includes a rental apartment community named Camden Gilbert. Closed sales in the 12 months ending December 7, 2026 were in homes built from 2002 to 2008. For new-home guidance nearby, see [new construction in the East Valley](/new-construction/).",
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
            "Agritopia Farm (3000 E. Ray Road): organic farm with a farm store. The farm's own site lists store hours as closed Monday, Tuesday to Friday 9 a.m. to 5 p.m., Saturday 9 a.m. to 6 p.m. and Sunday 10 a.m. to 4 p.m., while Agritopia's directory lists different hours, so confirm before visiting.",
            'Barnone (3000 E. Ray Road): a craft community hosting makers, including 12 West Brewing, Garage-East winery, Johnston Machine Co., The Uprooted Kitchen and others, with hours listed as Monday 11 a.m. to 10 p.m., Tuesday to Thursday 10 a.m. to 10 p.m., Friday and Saturday 10 a.m. to 11 p.m., and Sunday 11 a.m. to 9 p.m.',
            'The Coffee Shop (3000 E. Ray Road): open Monday to Thursday 7 a.m. to 8 p.m., Friday and Saturday 7 a.m. to 9 p.m., and Sunday 8 a.m. to 4 p.m.',
            "Joe's Farm Grill (3000 E. Ray Road): daily 7:30 a.m. to 9 p.m.",
            'Epicenter at Agritopia (3150 E. Ray Road): a mixed-use area with a published tenant directory that includes restaurants, shops, a barre studio and hair salons.',
          ],
        },
        {
          kind: 'p',
          text: 'Hours are as listed on agritopia.com on December 7, 2026 and change. Confirm with each business.',
        },
        { kind: 'h3', text: 'Resident and member amenities (not open to the public)' },
        {
          kind: 'p',
          text: "Per the owners' association website: a community center with a pool, putting greens, tennis courts and a meeting room with a kitchen; walking paths and parks with shaded ramadas, tot lots, and a basketball court. The association says pool and tennis court keys are obtained through the community manager, which indicates resident access. This list comes from a page with a 2017 footer.",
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
          text: "The Agritopia owners' association lists the following nearby schools: Higley Traditional Academy, Williams Field High School and Higley Satellite (Higley Unified School District), plus a private school, Gilbert Christian School. Official resources: [Higley Unified School District](https://www.husd.org/) and its [school boundaries page](https://www.husd.org/about-husd/school-boundaries). Confirm which district serves a specific address, since Gilbert also contains other districts.",
        },
        { kind: 'h3', text: 'School list (names only)' },
        {
          kind: 'ul',
          items: [
            '[Higley Traditional Academy](https://higleytraditional.husd.org/), 3391 E. Vest Avenue, Gilbert. See the school site for current grade levels. The school\'s site and the association list differ.',
            'Williams Field High School, 2076 S. Higley Road, Gilbert.',
            'Gilbert Christian School (private), 1424 S. Promenade Lane, Gilbert.',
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
          text: 'Higley Road and Ray Road meet at the community\'s corner. Nearby freeways include Loop 202 (Santan Freeway) and US 60 (Superstition Freeway).',
        },
        { kind: 'h3', text: 'Airports' },
        {
          kind: 'p',
          text: 'Approximate typical driving times, without live traffic, from Agritopia Farm at 3000 E. Ray Road, measured December 7, 2026 (America/Phoenix) with OpenStreetMap routing (OSRM). These are not live Google Maps traffic estimates and will vary with time of day.',
        },
        {
          kind: 'ul',
          items: [
            'Phoenix-Mesa Gateway Airport area (Sossaman Road): about 9 minutes and 4.4 miles, primarily via Ray Road and Sossaman Road.',
            'Phoenix Sky Harbor International Airport: about 38 minutes and 24.8 miles, primarily via Greenfield Road, US 60 (Superstition Freeway) and Loop 202 (Red Mountain Freeway).',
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
          text: "Verified against Agritopia's directory and each business's own site on December 7, 2026.",
        },
      ],
      favorites: [
        {
          name: "Joe's Farm Grill",
          kind: 'Restaurant',
          address: '3000 E. Ray Rd, Gilbert',
          url: 'https://www.joesfarmgrill.com/',
          note: 'Housed in the original Johnston family home. The restaurant describes its menu as comfort food.',
        },
        {
          name: 'The Coffee Shop',
          kind: 'Coffee',
          address: '3000 E. Ray Rd, Gilbert',
          url: 'https://thecoffeeshopaz.com/',
          note: 'A neighborhood coffee stop serving coffee and baked goods, open from 7 a.m. Monday to Saturday.',
        },
        {
          name: 'Barnone',
          kind: 'Makers and food',
          address: '3000 E. Ray Rd, Gilbert',
          url: 'https://barnoneaz.com/',
          note: 'A craft community of about a dozen makers, including a brewery, a winery and a kitchen concept, under one roof.',
        },
        {
          name: 'Agritopia Farm and Farm Store',
          kind: 'Farm',
          address: '3000 E. Ray Rd, Gilbert',
          url: 'https://www.agritopiafarm.com/',
          note: 'Certified organic produce, farm boxes, a community garden and seasonal classes and tours.',
        },
        {
          name: "Matt's Big Breakfast",
          kind: 'Breakfast',
          address: 'Epicenter, 3150 E. Ray Rd, Gilbert',
          url: 'https://mattsbigbreakfast.com/',
          note: "Breakfast restaurant listed in Epicenter's tenant directory.",
        },
        {
          name: 'Salt & Straw',
          kind: 'Ice cream',
          address: 'Epicenter, 3150 E. Ray Rd, Gilbert',
          url: 'https://saltandstraw.com/',
          note: "Ice cream shop listed in Epicenter's tenant directory.",
        },
        {
          name: 'barre3 Gilbert Epicenter',
          kind: 'Fitness studio',
          address: 'Epicenter, 3150 E. Ray Rd, Gilbert',
          url: 'https://barre3.com/studio-locations/gilbert-epicenter',
          note: 'A barre fitness studio inside Epicenter.',
        },
        {
          name: 'Garage-East',
          kind: 'Winery',
          address: 'Barnone, 3000 E. Ray Rd, Gilbert',
          url: 'https://www.garage-east.com/',
          note: "One of the makers listed in Barnone's tenant directory.",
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
          text: "Events below were read on the organizer's own page (agritopiafarm.com) on December 7, 2026. The organizer's event pages sometimes print 300 East Ray Road. The directory and Farm Night page use 3000 E. Ray Road, and this page uses 3000 E. Ray Road.",
        },
      ],
      events: [
        {
          name: 'Agritopia Farm Night',
          when: 'Wednesday, December 16, 2026, 5:00 to 8:00 p.m.',
          where: 'Agritopia Farm, 3000 E. Ray Road, Gilbert, AZ 85296.',
          cost: 'Free to attend and open to the public. Leashed pets are welcome. Free parking in the community.',
          detail:
            'A monthly evening farm market with produce, local makers and food, held the first and third Wednesday of each month from September through May, with no January event. The organizer also lists a free farm tour at 4 p.m. and a free class at 5 p.m. at Farm Nights. The organizer\'s FAQ still mentions the earlier 2025 to 2026 season dates. The December 16 listing appears on its events page.',
          url: 'https://www.agritopiafarm.com/farm-night',
          startDate: '2026-12-16T17:00:00-07:00',
          endDate: '2026-12-16T20:00:00-07:00',
          isFree: true,
          organizer: 'Agritopia Farm',
          organizerUrl: 'https://www.agritopiafarm.com/',
          streetAddress: '3000 E. Ray Road',
          locality: 'Gilbert',
          postalCode: '85296',
          schemaDescription: 'Monthly evening farm market with produce, local makers and food. Free to attend.',
        },
        {
          name: 'Mat Pilates in the Orchard',
          when: 'Saturday, December 19, 2026, 8:00 to 9:00 a.m.',
          where: 'The Orchard at Agritopia Farm.',
          cost: '$40 per ticket. Includes a goodie bag, a free 16 oz smoothie and photos. Bring your own mat. Taught by The Collective.',
          detail: 'A one-hour class in the orchard.',
          url: 'https://www.agritopiafarm.com/events/mat-pilates-in-the-orchard',
          startDate: '2026-12-19T08:00:00-07:00',
          endDate: '2026-12-19T09:00:00-07:00',
          offerPrice: '40',
          organizer: 'Agritopia Farm',
          organizerUrl: 'https://www.agritopiafarm.com/',
          streetAddress: '3000 E. Ray Road',
          locality: 'Gilbert',
          postalCode: '85296',
          schemaDescription: 'One-hour mat pilates class in the orchard with The Collective. Bring your own mat.',
        },
        {
          name: 'Evergreen Wreath Making Class',
          when: 'Saturday, December 19, 2026, 10:00 a.m. to noon.',
          where: 'Outdoor pavilion at Agritopia Farm.',
          cost: '$140. All supplies included. Taught by Honeybee Home.',
          detail: 'A wreath-making class at the farm.',
          url: 'https://www.agritopiafarm.com/events/evergreen-wreath-making-class',
          startDate: '2026-12-19T10:00:00-07:00',
          endDate: '2026-12-19T12:00:00-07:00',
          offerPrice: '140',
          organizer: 'Agritopia Farm',
          organizerUrl: 'https://www.agritopiafarm.com/',
          streetAddress: '3000 E. Ray Road',
          locality: 'Gilbert',
          postalCode: '85296',
        },
        {
          name: 'Build Your Own Sangria Kit',
          when: 'Saturday, January 9, 2027, 10:00 a.m. to noon.',
          where: 'Outdoor classroom at Agritopia Farm, next to the community garden.',
          cost: '$45 per person. Limited to 30 spots. Taught by Twisted Botanist.',
          detail: 'A class at the farm classroom.',
          url: 'https://www.agritopiafarm.com/events/build-your-own-sangria-kit',
          startDate: '2027-01-09T10:00:00-07:00',
          endDate: '2027-01-09T12:00:00-07:00',
          offerPrice: '45',
          organizer: 'Agritopia Farm',
          organizerUrl: 'https://www.agritopiafarm.com/',
          streetAddress: '3000 E. Ray Road',
          locality: 'Gilbert',
          postalCode: '85296',
        },
        {
          name: 'Heritage District Farmers Market (outside Agritopia)',
          when: 'Saturdays, October through March, 8:00 a.m. to noon (7:00 to 11:00 a.m. April through September).',
          where: '92 W. Vaughn Ave., Downtown Gilbert Heritage District, Gilbert. This market is outside Agritopia.',
          cost: 'Free parking. Leashed pets are welcome. Organized by the Arizona Urban Agriculture Foundation.',
          detail: 'A downtown Gilbert market, not inside Agritopia.',
          url: 'https://azurbanag.org/heritage-district-farmers-market',
          streetAddress: '92 W. Vaughn Ave.',
          locality: 'Gilbert',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Does Agritopia have an HOA?',
      answer: `Yes. The Agritopia Residential Neighborhood Owners' Association manages the residential area, with assessments due quarterly on January 1, April 1, July 1 and October 1, and a $15.00 late fee if payment is not received by the 30th of the due month. The association's public page does not list the regular assessment dollar amount. HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026, are based on only ${hoa.count} listings, a small sample, and showed quarterly assessments from ${moneyCents(hoa.quarterMin)} to ${moneyCents(hoa.quarterMax)} (median ${moneyCents(hoa.medianQuarter)} per quarter, or ${moneyCents(hoa.monthMedian)} per month), including a master and neighborhood structure. Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
    },
    {
      question: 'What amenities does Agritopia have?',
      answer:
        "The residential association lists a community center with a pool, putting greens and tennis courts for residents, plus paths, parks and a basketball court. Public spaces include Agritopia Farm, Barnone, The Coffee Shop, Joe's Farm Grill and Epicenter.",
    },
    {
      question: 'Is Agritopia a working farm?',
      answer:
        'Yes. More than 11 acres of the 160-acre site are certified organic farmland run by Agritopia Farm, and the farm sells produce through a farm store and farm boxes.',
    },
    {
      question: "Can the public visit Agritopia's farm and restaurants?",
      answer:
        "Yes. The farm store, Barnone, The Coffee Shop, Joe's Farm Grill and Epicenter businesses are open to the public during their listed hours. The residential pool and tennis courts are keyed through the association and are not public amenities.",
    },
    {
      question: 'What is Agritopia Farm Night?',
      answer:
        'A free evening farm market held the first and third Wednesday of each month from September through May, except January, at 3000 E. Ray Road. The next listed date is December 16, 2026.',
    },
    {
      question: 'How many homes are in Agritopia?',
      answer:
        'Wikipedia reports 452 lots. That count is not confirmed by the ARMLS pull, which covers sales rather than a total lot count. Confirm with the association, the Town of Gilbert or a plat.',
    },
    { question: 'What is the average home price in Agritopia?', answer: priceAnswer },
    {
      question: 'What school district is Agritopia in?',
      answer:
        "The owners' association lists Higley Unified School District schools, including Higley Traditional Academy and Williams Field High School. Confirm the assigned schools for a specific address with the district.",
    },
    {
      question: 'Is new construction available in Agritopia?',
      answer:
        "As of December 7, 2026, Agritopia's official pages do not advertise new homes or lots for sale. Epicenter includes a rental apartment community named Camden Gilbert.",
    },
  ],
  sources: [
    { label: 'Agritopia', url: 'https://www.agritopia.com/' },
    { label: 'Agritopia directory', url: 'https://www.agritopia.com/directory' },
    { label: 'Agritopia map', url: 'https://www.agritopia.com/map' },
    {
      label: "Agritopia owners' association community information",
      url: 'https://www.agritopianeighborhood.org/page/15085~156094/community-information',
    },
    {
      label: "Agritopia owners' association amenities",
      url: 'https://www.agritopianeighborhood.org/page/15085~156093/amenities',
    },
    { label: 'Wikipedia, Agritopia (secondary source)', url: 'https://en.wikipedia.org/wiki/Agritopia' },
    { label: 'Arizona Urban Agriculture Foundation', url: 'https://azurbanag.org/' },
    { label: 'Agritopia Farm', url: 'https://www.agritopiafarm.com/' },
    { label: 'Agritopia Farm events', url: 'https://www.agritopiafarm.com/events' },
    { label: 'Farm Night', url: 'https://www.agritopiafarm.com/farm-night' },
    { label: 'Epicenter at Agritopia', url: 'https://www.epicenteratagritopia.com/' },
    { label: 'Heritage District Farmers Market', url: 'https://azurbanag.org/heritage-district-farmers-market' },
    { label: 'Higley Unified School District boundaries', url: 'https://www.husd.org/about-husd/school-boundaries' },
    { label: 'Higley Traditional Academy', url: 'https://higleytraditional.husd.org/' },
    { label: "Joe's Farm Grill", url: 'https://www.joesfarmgrill.com/' },
    { label: 'The Coffee Shop', url: 'https://thecoffeeshopaz.com/' },
    { label: 'Barnone', url: 'https://barnoneaz.com/' },
    {
      label: 'OpenStreetMap routing (OSRM), measured December 7, 2026 from 3000 E. Ray Road',
      url: 'https://router.project-osrm.org',
    },
  ],
  related: [
    { href: '/communities/', label: 'All communities' },
    { href: '/communities/gilbert/', label: 'Gilbert' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/assumable-mortgages/', label: 'Assumable mortgages' },
  ],
};
