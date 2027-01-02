import type { CommunityGuide } from './types';

const ARMLS_JAN_2027 =
  'Based on information from the Arizona Regional Multiple Listing Service for the period January 2, 2026 through January 2, 2027.';

export const ocotillo: CommunityGuide = {
  slug: 'ocotillo',
  name: 'Ocotillo',
  cityName: 'Chandler',
  citySlug: 'chandler',
  cityCrumbLinks: true,
  h1: 'Ocotillo, Chandler, Arizona: A Local Guide',
  title: 'Ocotillo, Chandler AZ: Lakes, Homes and HOA | Dan Shelhamer',
  description:
    'A local guide to Ocotillo in Chandler, AZ: the lakes and named neighborhoods, HOA structure, golf, Downtown Ocotillo, schools and a dated market snapshot.',
  intro:
    'Ocotillo is a master-planned community in south Chandler built around a system of lakes, with a 27-hole golf club and a dining district called Downtown Ocotillo at Queen Creek Road. It is made up of many named neighborhoods, from older lakeside subdivisions to newer townhome and condominium projects. This guide covers how the community is organized, the named neighborhoods, which amenities are for residents, nearby public parks, schools, and a dated market snapshot.',
  cardText:
    'A master-planned community in south Chandler built around lakes, with a 27-hole golf club and Downtown Ocotillo.',
  postalCode: '85248',
  streetAddress: '2577 W Queen Creek Rd, Ste. 105',
  officialUrl: 'https://www.oca-az.com/',
  verifiedLabel: 'January 2, 2027',
  verifiedIso: '2027-01-02',
  quickFacts: [
    {
      label: 'Location',
      value:
        'South Chandler, Arizona, ZIP 85248. The Ocotillo Community Association onsite office is at 2577 W Queen Creek Rd, Ste. 105, Chandler, AZ 85248, in Downtown Ocotillo.',
    },
    {
      label: 'Type',
      value:
        'Master-planned community of named neighborhoods, including single-family, townhome and condominium subdivisions',
    },
    {
      label: 'Size',
      value: 'The original Declaration describes the developer as developing approximately 2,700 acres known as Ocotillo',
    },
    {
      label: 'Declaration',
      value: "Recorded April 7, 1986, per the association's Design Standards and Community Rules",
    },
    {
      label: 'HOA',
      value:
        'Yes, Ocotillo Community Association, managed by CCMC, with an onsite office. Some subdivisions also have a sub-association.',
    },
    {
      label: 'Golf',
      value: 'Ocotillo Golf Club, a 27-hole daily-fee course at 3751 S. Clubhouse Drive',
    },
  ],
  market: {
    asOfLabel: 'January 2, 2027',
    closedSalesCaption: 'Closed sales from January 2, 2026 to January 2, 2027',
    sourceLine: ARMLS_JAN_2027,
    scope:
      'Closed sales from January 2, 2026 to January 2, 2027, for Ocotillo subdivisions in the pull, including neighborhoods recorded without "Ocotillo" in the MLS subdivision name, such as Corona Del Mar, Cottonwood Springs, Cypress Point, Montefino Village, Peninsula, Silverlake, Spyglass Bay, Stillwater Cove, Villa Del Lago and Waters Edge. Active listings are as of January 2, 2027.',
    rows: [
      {
        propertyType: 'Single-family',
        closedSales: 130,
        medianSoldPrice: 775_000,
        soldPriceMin: 390_000,
        soldPriceMax: 2_050_000,
        medianPricePerSqFt: 314.39,
        medianDaysOnMarket: 40.5,
        activeListings: 35,
      },
      {
        propertyType: 'Townhouse',
        closedSales: 23,
        medianSoldPrice: 395_000,
        soldPriceMin: 260_000,
        soldPriceMax: 550_000,
        medianPricePerSqFt: 267.86,
        medianDaysOnMarket: 56,
        activeListings: 15,
      },
      {
        propertyType: 'Condo (recorded as Apartment)',
        closedSales: 34,
        medianSoldPrice: 402_500,
        soldPriceMin: 300_000,
        soldPriceMax: 630_000,
        medianPricePerSqFt: 341.8,
        medianDaysOnMarket: 85,
        activeListings: 11,
      },
    ],
    sizes: [
      {
        label: 'Single-family homes',
        sqftMin: 1311,
        sqftMax: 5500,
        lotMin: 3281,
        lotMax: 22287,
        acresMin: '0.08',
        acresMax: '0.51',
        yearMin: 1989,
        yearMax: 2018,
      },
      {
        label: 'Townhomes',
        sqftMin: 1244,
        sqftMax: 1916,
        yearMin: 2002,
        yearMax: 2022,
      },
      {
        label: 'Condos',
        sqftMin: 861,
        sqftMax: 1584,
        yearMin: 2005,
        yearMax: 2026,
      },
    ],
    notes: [
      'One additional closed sale was recorded as a patio home and is not shown in the table.',
      'About 69.1% of closed sales were single-family homes, about 12.2% were townhomes, about 18.1% were condos and one sale (about 0.5%) was a patio home. Prices vary by neighborhood and home type.',
    ],
  },
  sections: [
    {
      id: 'overview',
      jump: 'Overview',
      title: 'Community overview',
      blocks: [
        {
          kind: 'p',
          text: 'By Dan Shelhamer, REALTOR®, Done Deal. Arizona license SA708630000.',
        },
        { kind: 'h3', text: 'Location and boundaries' },
        {
          kind: 'p',
          text: 'The Ocotillo Community Association onsite office is at 2577 W Queen Creek Rd, Ste. 105, Chandler, AZ 85248, which the association describes as located in Downtown Ocotillo [1]. The association\'s July 28, 2026 open session minutes record approval of a monument rebuild at Alma School and Sandpiper, and its January 27, 2026 minutes record illuminated signage at Alma School Road and Lake Drive [2][3].',
        },
        {
          kind: 'p',
          text: "A single official statement of the community's outer boundaries was not found in the public sources reviewed, so this guide does not list boundary streets. Nearly all closed sales matched to Ocotillo in the market snapshot below are recorded in ZIP 85248.",
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: "The Declaration of Covenants, Conditions and Restrictions for Ocotillo was recorded in the Official Records of Maricopa County on April 7, 1986, per the association's Design Standards and Community Rules, adopted October 27, 2026 [4]. The Declaration itself is dated October 7, 1985, and names Ocotillo West Joint Venture as the Declarant and developer of approximately 2,700 acres of land in Chandler known as Ocotillo [5]. The Declaration describes a staged development intended to include residential, office and commercial areas, lakes, parks and golf courses [5].",
        },
        { kind: 'h3', text: 'What makes Ocotillo distinct' },
        {
          kind: 'ul',
          items: [
            'A lake system maintained by the association. The association\'s rules cover watercraft registration, decals and no-wake rules, and limit fishing to members on a catch and release basis [4].',
            'Ocotillo Golf Club, a 27-hole course designed by Ted Robinson, with three nine-hole courses played in combination [6].',
            'Downtown Ocotillo, a dining and retail district at 2577 W. Queen Creek Road that also houses the association office [1][7].',
          ],
        },
        { kind: 'h3', text: 'Map' },
        {
          kind: 'p',
          text: 'Approximate area. The association office is at 2577 W Queen Creek Rd, Chandler, AZ 85248. This guide does not draw a boundary.',
        },
      ],
    },
    {
      id: 'neighborhoods',
      jump: 'Neighborhoods',
      title: 'Neighborhoods inside Ocotillo',
      blocks: [
        {
          kind: 'p',
          text: "Ocotillo is not one subdivision. The association's documents page lists separate community paint palettes for its neighborhoods, and its Design Standards name several subdivisions that may have their own sub-association [4][8].",
        },
        { kind: 'h3', text: "Neighborhoods named on the association's paint palette list" },
        {
          kind: 'p',
          text: "The association's documents page lists paint palettes for: Balboa Point, Catalina Shores and Laguna Cove (grouped as Balboa Way); Camelot Cove; Carmel Bay; Corona Del Mar I and II; Cottonwood Springs; Cypress Point; Discovery and Premier I and II; Echelon; Enclave and Retreat; Estates; Greenbriar; Harbour Club; Horizons I and II; Legends; Montefino Village; Monterey Bay; Peninsula; Sandpiper Shores; Silverlake; Spyglass Bay; Stillwater Cove; The Waters; Villa Del Lago; Watermark; Waters Edge; and Windward [8].",
        },
        { kind: 'h3', text: 'Subdivisions that may have a sub-association' },
        {
          kind: 'p',
          text: 'The Design Standards say certain subdivisions, including Crown Point, Embarcadero, The Island, Montefino Village and Santorini Shores, contain amenities, open spaces or common areas unique to those subdivisions, and may be governed by a sub-association with its own governing documents and architectural standards. Where a sub-association exists, approval from both the sub-association and the Ocotillo Design Review Board is required for exterior changes [4]. The same document names The Island, The Vistas and Santorini Shores as custom home construction areas [4].',
        },
        { kind: 'h3', text: 'Attached homes and condominiums' },
        {
          kind: 'p',
          text: 'MLS records for the past 12 months include townhome and condominium sales in Bridges at Ocotillo, Echelon at Ocotillo, Siena at Ocotillo, the Cays at Downtown Ocotillo and The Ocotillo Collection Condominiums. The market snapshot below separates these from single-family homes.',
        },
        {
          kind: 'p',
          text: 'If you are comparing homes in different parts of Ocotillo, ask for the resale disclosure for the specific home, including any sub-association documents.',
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
          text: 'Closed sales in the 12 months ending January 2, 2027 were mostly single-family homes. See the market snapshot for the split by property type, home sizes, lot sizes and build years. The association does not publish a public breakdown of home sizes or builders by neighborhood, so I do not list builders here.',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: 'Every property owner within Ocotillo is a mandatory member of the Ocotillo Community Association, which maintains and manages the common areas. The Board of Directors has no fewer than five and no more than eleven directors, elected at the annual meeting, and the Board retains a professional management company [4]. The association is managed by CCMC, and the onsite office is open Monday through Friday, 9 AM to 5 PM [1].',
        },
        {
          kind: 'p',
          text: 'Exterior changes need written approval from the Ocotillo Design Review Board before work begins [4].',
        },
        {
          kind: 'p',
          text: "The association's assessment pages require a resident login, and I did not find a public 2027 assessment amount in the documents reviewed. HOA dues reported in ARMLS listings vary widely by neighborhood and property type, which fits a community where some subdivisions have their own sub-association. Ask me for the current assessment on a specific home, and confirm dues and any transfer or disclosure fees in the resale disclosure packet.",
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: 'Closed sales in the 12 months ending January 2, 2027 include condominium units recorded as built in 2023, 2024 and 2026, mostly in the Cays at Downtown Ocotillo and one in The Ocotillo Collection Condominiums. I did not confirm whether a builder is currently selling new units there. For general guidance on builder contracts, see [new construction in the East Valley](/new-construction/).',
        },
        { kind: 'market' },
        { kind: 'h3', text: 'Homes for sale and recent sales' },
        {
          kind: 'p',
          text: 'I send current Ocotillo listings and recent sales on request, including a breakdown by neighborhood. Use the two short forms below, or the [home search form](/property-search/).',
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
            'Blue Heron Park (City of Chandler, 1399 W. Lake Drive, Chandler 85248): a neighborhood park with two play structures, pavilions and 0.30 mile of walking path, open 6 a.m. to 10:30 p.m. [9]',
            'Fox Crossing Park (City of Chandler, 3572 S. Sandpiper Drive, Chandler 85248): a 5-acre park near Basha Elementary with 0.28 miles of walking paths, a basketball court, a sand volleyball court and a playground [10].',
            'Snedigar Sportsplex and Recreation Center (City of Chandler, 4500 S. Basha Road, Chandler 85248): a 90-acre facility in south Chandler with a 35,000-square-foot skate park, baseball and softball fields, soccer fields, a cricket field, playgrounds, a dog park and picnic pavilions [11].',
            'Dobson Park (City of Chandler, 1625 W. Ryan Road, Chandler 85286): a neighborhood park north of Queen Creek Road with a basketball court, two sand volleyball courts, a playground and 0.61 miles of walking trail [12].',
            'Ocotillo Golf Club (3751 S. Clubhouse Drive, Chandler 85248): a daily-fee golf facility open to public tee times, with Tillo\'s Kitchen and Patio [6].',
            'Downtown Ocotillo: a dining district with lakeside paths [7].',
          ],
        },
        {
          kind: 'p',
          text: 'Blue Heron Park, Fox Crossing Park and Snedigar Sportsplex sit on or near streets inside or beside Ocotillo. Check the city park pages for current hours and any closures.',
        },
        { kind: 'h3', text: 'Resident amenities (not open to the public)' },
        {
          kind: 'p',
          text: "The association's rules say its parks are for the use of members and guests only, open from sunrise to 10:00 p.m., and that membership cards must be carried in the parks [4].",
        },
        {
          kind: 'ul',
          items: [
            'Lakes. Fishing is for members only and is catch and release only. Swimming and wading are not permitted in the lakes, which are filled with reclaimed water. Watercraft must be approved and registered with the association, and all association lakes are no-wake zones [4].',
            'Pickleball. Eight pickleball courts, two reservable and six for open play, open 5:00 a.m. to 11:00 p.m. Courts are for Ocotillo residents, and guests (maximum of 3 per household) must be accompanied by the homeowner [4].',
            'Tennis. Courts open 7:00 a.m. to 10:00 p.m., for Ocotillo residents, with guests accompanied by the homeowner [4].',
          ],
        },
        {
          kind: 'p',
          text: "The association's amenities page requires a resident login, so this guide does not list other association amenities. Some subdivisions named above may have their own amenities through a sub-association [4].",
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
          text: 'The association office address falls within Chandler Unified District, according to U.S. Census Bureau geocoding with school district boundaries [13]. Chandler Unified assigns students to an attendance boundary school by street address and publishes boundary maps [14].',
        },
        {
          kind: 'ul',
          items: [
            '[Chandler Unified School District](https://www.cusd80.com/)',
            '[Chandler Unified boundary maps](https://www.cusd80.com/parents-students/enroll/boundary-maps)',
          ],
        },
        { kind: 'h3', text: 'Nearby district schools (names and grade levels only)' },
        {
          kind: 'p',
          text: 'These are Chandler Unified schools near the association office, from National Center for Education Statistics 2024-25 school location data [15]. They are not confirmed assignments.',
        },
        {
          kind: 'ul',
          items: [
            'Chandler Traditional Academy, Independence (1405 W Lake Dr), prekindergarten through 6th grade',
            'Basha Elementary (3535 S Basha Rd), prekindergarten through 6th grade',
            'Anna Marie Jacobson Elementary School (1515 NW Jacaranda Pkwy), prekindergarten through 6th grade',
            'Robert and Danell Tarwater Elementary (2300 S Gardner Dr), prekindergarten through 6th grade',
            'Bogle Junior High School (1600 W Queen Creek Rd), 7th and 8th grade',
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
        { kind: 'h3', text: 'Major roads' },
        {
          kind: 'p',
          text: 'The association office is on W Queen Creek Road [1]. Association minutes refer to monuments and signage at Alma School Road and Sandpiper and at Alma School Road and Lake Drive [2][3].',
        },
        { kind: 'h3', text: 'Nearby destinations' },
        {
          kind: 'ul',
          items: [
            'Downtown Ocotillo, at the association office address on W Queen Creek Road [1][7]',
            'Ocotillo Golf Club, 3751 S. Clubhouse Drive [6]',
            'Snedigar Sportsplex, 4500 S. Basha Road [11]',
            'Downtown Chandler, covered in the [Chandler guide](/communities/chandler/)',
          ],
        },
        {
          kind: 'p',
          text: 'I have not listed drive times here. Ask me and I will check the route from a specific home.',
        },
        {
          kind: 'p',
          text: "For road and park projects elsewhere in the city, see [Chandler: what's coming](/east-valley/chandler/whats-coming/).",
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
          text: "All entries were checked against the business's own site, the Downtown Ocotillo directory or a City of Chandler page on January 2, 2027.",
        },
      ],
      favorites: [
        {
          name: 'Bottle & Bean',
          kind: 'Coffee and breakfast',
          address: '2577 W Queen Creek Rd #100, Chandler',
          url: 'https://bottle-bean.com/',
          schemaType: 'CafeOrCoffeeShop',
          note: 'A coffee shop in Downtown Ocotillo that the district describes as serving coffee and breakfast.',
        },
        {
          name: 'LUCCA Coastal Kitchen',
          kind: 'Restaurant',
          address: 'Downtown Ocotillo, 2577 W. Queen Creek Road, Chandler',
          url: 'https://www.luccachandler.com/',
          schemaType: 'Restaurant',
          note: 'A restaurant listed in the Downtown Ocotillo directory, with a separate LUCCA Living Room listed at the same district.',
        },
        {
          name: 'The Trophy Room',
          kind: 'Restaurant and bar',
          address: 'Downtown Ocotillo, Chandler',
          url: 'https://www.thetrophybar.com/',
          schemaType: 'Restaurant',
          note: "Listed in the Downtown Ocotillo directory. The district's home page refers to it as the Trophy Bar.",
        },
        {
          name: 'BONSAI',
          kind: 'Dining',
          address: 'Downtown Ocotillo, Chandler',
          url: 'https://www.bonsaichandler.com/',
          schemaType: 'Restaurant',
          note: 'A dining spot listed in the Downtown Ocotillo directory.',
        },
        {
          name: 'Ocotillo Golf Club',
          kind: 'Golf',
          address: '3751 S. Clubhouse Drive, Chandler',
          url: 'https://ocotillogolf.com/',
          schemaType: 'GolfCourse',
          note: "A 27-hole daily-fee course designed by Ted Robinson, with Tillo's Kitchen and Patio.",
        },
        {
          name: 'Snedigar Sportsplex',
          kind: 'City park',
          address: '4500 S. Basha Road, Chandler',
          url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/snedigar-sportsplex',
          schemaType: 'Park',
          note: 'A 90-acre City of Chandler sports complex with a skate park, fields, playgrounds and a dog park.',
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
          text: 'I did not find confirmed public events inside Ocotillo for the coming weeks. The Chandler events below are nearby, outside Ocotillo. Resident-only association events are left out. Last checked against the verified events calendar on December 31, 2026.',
        },
        {
          kind: 'p',
          text: 'See [Things to Do in the East Valley This Weekend](/events/this-weekend/) for this weekend\'s list.',
        },
      ],
      events: [
        {
          name: 'Downtown Chandler Farmers Market',
          heading: 'Downtown Chandler Farmers Market (nearby, Downtown Chandler)',
          when: 'Saturdays, 9:00 AM to 1:00 PM',
          where: 'Dr. A.J. Chandler Park, 3 S. Arizona Ave.',
          cost: 'Free entry.',
          detail: 'Nearby, Downtown Chandler.',
          url: 'https://downtownchandler.org/farmers-market/market-info',
        },
        {
          name: '32nd Annual Chandler Multicultural Festival',
          heading: '32nd Annual Chandler Multicultural Festival (nearby, Downtown Chandler)',
          when: 'Saturday, January 16, 2027, 11:00 AM to 6:00 PM',
          where: 'Dr. A.J. Chandler Park.',
          cost: 'Free.',
          detail: 'Nearby, Downtown Chandler.',
          url: 'https://www.chandleraz.gov/events/32nd-annual-chandler-multicultural-festival',
          startDate: '2027-01-16T11:00:00-07:00',
          endDate: '2027-01-16T18:00:00-07:00',
          isFree: true,
          locality: 'Chandler',
        },
        {
          name: 'Downtown Chandler Third Thursday',
          heading: 'Downtown Chandler Third Thursday (nearby, Downtown Chandler)',
          when: 'Thursday, January 21, 2027, 5:00 PM to 9:00 PM',
          where: 'Downtown Chandler.',
          cost: 'Free.',
          detail: 'Nearby, Downtown Chandler.',
          url: 'https://downtownchandler.org/events/third-thursday',
          startDate: '2027-01-21T17:00:00-07:00',
          endDate: '2027-01-21T21:00:00-07:00',
          isFree: true,
          locality: 'Chandler',
        },
        {
          name: 'Airport Day',
          heading: 'Airport Day (nearby, Chandler)',
          when: 'Saturday, January 23, 2027, 10:00 AM to 2:00 PM',
          where: 'Chandler Municipal Airport, 2380 S. Stinson Way.',
          cost: 'Free.',
          detail: 'Nearby, Chandler.',
          url: 'https://www.chandleraz.gov/events/airport-day',
          startDate: '2027-01-23T10:00:00-07:00',
          endDate: '2027-01-23T14:00:00-07:00',
          isFree: true,
          streetAddress: '2380 S. Stinson Way',
          locality: 'Chandler',
        },
        {
          name: 'Chandler Chamber Ostrich Festival',
          heading: 'Chandler Chamber Ostrich Festival (nearby, Chandler)',
          when: 'March 12 to 14 and March 19 to 21, 2027',
          where: 'Rawhide Western Town and Event Center, 5700 W. North Loop Rd.',
          cost: 'Ticketed.',
          detail: 'Nearby, Chandler.',
          url: 'https://ostrichfestival.com/',
          endDate: '2027-03-21T23:59:00-07:00',
          streetAddress: '5700 W. North Loop Rd',
          locality: 'Chandler',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Does Ocotillo have an HOA?',
      answer:
        'Yes. Every property owner within Ocotillo is a mandatory member of the Ocotillo Community Association, which is managed by CCMC with an onsite office in Downtown Ocotillo. Some subdivisions, including Crown Point, Embarcadero, The Island, Montefino Village and Santorini Shores, may also have a sub-association.',
    },
    {
      question: 'How much are Ocotillo HOA fees?',
      answer:
        "The association's assessment pages require a resident login, so this guide does not list an assessment amount. Dues reported in MLS listings vary by neighborhood and property type. Ask me for the current assessment on a specific home, and confirm it in the resale disclosure packet.",
    },
    {
      question: 'What is the average home price in Ocotillo?',
      answer: `The median sold price for single-family homes in the 12 months ending January 2, 2027 was $775,000 (range $390,000 to $2,050,000), based on 130 sales. Townhomes had a median sold price of $395,000 and condos $402,500. ${ARMLS_JAN_2027} Prices vary by neighborhood and home type.`,
    },
    {
      question: 'Can anyone fish or boat on the Ocotillo lakes?',
      answer:
        "The association's rules say fishing is for members only and is catch and release only, and that watercraft must be approved by the association. Swimming and wading are not permitted in the lakes.",
    },
    {
      question: 'Is Ocotillo Golf Club open to the public?',
      answer:
        'Yes. Ocotillo Golf Club is a daily-fee facility with 27 holes, made up of three nine-hole courses.',
    },
    {
      question: 'Which school district serves Ocotillo?',
      answer:
        'Ocotillo is in Chandler Unified School District, which assigns schools by street address. Nearby district schools include Chandler Traditional Academy, Independence, Basha Elementary and Bogle Junior High School. Confirm the assigned schools for a specific address with the district.',
    },
    {
      question: 'Are there townhomes or condos in Ocotillo?',
      answer:
        'Yes. MLS records show townhome sales in Bridges at Ocotillo, Echelon at Ocotillo and Siena at Ocotillo, and condo sales in the Cays at Downtown Ocotillo and The Ocotillo Collection Condominiums, alongside single-family neighborhoods.',
    },
  ],
  sources: [
    { label: 'Ocotillo Community Association, home page', url: 'https://www.oca-az.com/home/' },
    {
      label: 'Ocotillo Community Association, Open Session Minutes, July 28, 2026',
      url: 'https://www.oca-az.com/editor_upload/File/Homeowner%20Documents/Meeting%20Minutes/Board%20of%20Director%20Meeting%20Minutes/Open%20Session%20Minutes%202026/Open%20Session%20Minutes%2007_28_26.pdf',
    },
    {
      label: 'Ocotillo Community Association, Open Session Minutes, January 27, 2026',
      url: 'https://www.oca-az.com/editor_upload/File/Homeowner%20Documents/Meeting%20Minutes/Board%20of%20Director%20Meeting%20Minutes/Open%20Session%20Minutes%202026/Open%20Session%20Minutes%2001_27_26.pdf',
    },
    {
      label: 'Ocotillo Community Association, Design Standards and Community Rules (adopted October 27, 2026)',
      url: 'https://www.oca-az.com/editor_upload/File/Homeowner%20Documents/Design%20Review/Design%20Standards%20and%20Community%20Rules.pdf',
    },
    {
      label: 'Ocotillo Community Association, Ocotillo CC&Rs',
      url: "https://www.oca-az.com/editor_upload/File/Homeowner%20Documents/General/Ocotillo%20CCR's.pdf",
    },
    { label: 'Ocotillo Golf Club, home page', url: 'https://ocotillogolf.com/' },
    { label: 'Downtown Ocotillo, home page', url: 'https://www.dtocotillo.com' },
    {
      label: "Ocotillo Community Association, Documents (community paint palettes)",
      url: 'https://www.oca-az.com/documents/',
    },
    {
      label: 'City of Chandler, Blue Heron Park',
      url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/blue-heron-park',
    },
    {
      label: 'City of Chandler, Fox Crossing Park',
      url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/fox-crossing-park',
    },
    {
      label: 'City of Chandler, Snedigar Sportsplex',
      url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/snedigar-sportsplex',
    },
    {
      label: 'City of Chandler, Dobson Park',
      url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/dobson-park',
    },
    {
      label: 'U.S. Census Bureau geocoder, school district geography for 2577 W Queen Creek Rd, Chandler, AZ 85248',
      url: 'https://geocoding.geo.census.gov/',
    },
    {
      label: 'Chandler Unified School District, Boundary Maps',
      url: 'https://www.cusd80.com/parents-students/enroll/boundary-maps',
    },
    {
      label: 'National Center for Education Statistics, public school locations 2024-25',
      url: 'https://nces.ed.gov/opengis/rest/services/K12_School_Locations/EDGE_ADMINDATA_PUBLICSCH_2425/MapServer',
    },
    { label: 'Downtown Ocotillo, Experiences directory', url: 'https://www.dtocotillo.com/experiences' },
    {
      label: 'Arizona Regional Multiple Listing Service, via Flexmls, pulled January 2, 2027 (aggregate statistics only)',
    },
    {
      label:
        'Events: verified events calendar for December 31, 2026 to March 28, 2027, last verified December 28 or December 31, 2026',
    },
  ],
  related: [
    { href: '/communities/chandler/', label: 'Chandler' },
    { href: '/communities/fulton-ranch/', label: 'Fulton Ranch' },
    { href: '/east-valley/chandler/whats-coming/', label: "Chandler: what's coming" },
    { href: '/communities/', label: 'All communities' },
    { href: '/events/this-weekend/', label: 'This weekend' },
    { href: '/property-search/', label: 'Home search' },
    { href: '/home-valuation/', label: 'Home value' },
    { href: '/contact/', label: 'Contact' },
  ],
  disclosure:
    'Disclosure: Equal Housing Opportunity. Information is deemed reliable but not guaranteed. Based on information from the Arizona Regional Multiple Listing Service for the period January 2, 2026 through January 2, 2027. Dan Shelhamer, REALTOR®, Done Deal. Arizona license SA708630000.',
};
