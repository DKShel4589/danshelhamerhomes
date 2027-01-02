import type { CommunityGuide } from './types';

const ARMLS_JAN_2027 =
  'Based on information from the Arizona Regional Multiple Listing Service for the period January 2, 2026 through January 2, 2027.';

export const fultonRanch: CommunityGuide = {
  slug: 'fulton-ranch',
  name: 'Fulton Ranch',
  cityName: 'Chandler',
  citySlug: 'chandler',
  cityCrumbLinks: true,
  h1: 'Fulton Ranch, Chandler, Arizona: A Local Guide',
  title: 'Fulton Ranch, Chandler AZ: Lakes, Homes and HOA | Dan Shelhamer',
  description:
    'A local guide to Fulton Ranch in Chandler, AZ: the lakes, named parcels, 2026 HOA assessments, The Island, nearby parks, schools and a dated market snapshot.',
  intro:
    'Fulton Ranch is a lake community in south Chandler governed by the Fulton Ranch Homeowners Association. The association describes seven neighborhoods within the master association, two sub-associations and one custom home neighborhood, and its lakes, parks, playgrounds, ramadas and basketball courts are part of the common areas it maintains. This guide covers how the community is organized, the named parcels, the 2026 assessments, nearby public parks, schools, and a dated market snapshot.',
  cardText:
    'A lake community in south Chandler with named parcels, two neighborhood associations and The Island custom home parcel.',
  postalCode: '85248',
  streetAddress: '4777 S Fulton Ranch Blvd',
  officialUrl: 'https://www.fultonranchhoa.com/',
  verifiedLabel: 'January 2, 2027',
  verifiedIso: '2027-01-02',
  quickFacts: [
    {
      label: 'Location',
      value:
        "South Chandler, Arizona, ZIP 85248. The association's 2026 annual meeting was held at the Serenity Shores Clubhouse, 4777 S Fulton Ranch Blvd, Chandler, AZ 85248.",
    },
    {
      label: 'Type',
      value:
        'Master-planned lake community with named parcels, two neighborhood associations and a gated custom home parcel',
    },
    {
      label: 'Size',
      value: 'The master association reserve study lists 960 units; The Island (Parcel 6) reserve study lists 64 units',
    },
    {
      label: 'Declaration',
      value: 'Recorded January 14, 2005, per an association resolution',
    },
    {
      label: 'HOA',
      value: 'Yes, Fulton Ranch Homeowners Association, managed by CCMC',
    },
    {
      label: '2026 assessment',
      value: '$672 per quarter, or $990 per quarter for residents at The Island, per the association',
    },
  ],
  market: {
    asOfLabel: 'January 2, 2027',
    closedSalesCaption: 'Closed sales from January 2, 2026 to January 2, 2027',
    sourceLine: ARMLS_JAN_2027,
    scope:
      'Closed sales from January 2, 2026 to January 2, 2027, for Fulton Ranch subdivisions in the pull, including Fulton Ranch Parcels 1 through 7, Serenity Shores Condominium at Fulton Ranch, Crescent Falls at Fulton Ranch and Reserve at Fulton Ranch. Active listings are as of January 2, 2027. This is a small sample, so medians can move with a few sales.',
    rows: [
      {
        propertyType: 'Single-family',
        closedSales: 25,
        medianSoldPrice: 1_070_000,
        soldPriceMin: 490_000,
        soldPriceMax: 4_625_000,
        medianPricePerSqFt: 352.72,
        medianDaysOnMarket: 41,
        activeListings: 9,
      },
      {
        propertyType: 'Townhouse',
        closedSales: 10,
        medianSoldPrice: 583_500,
        soldPriceMin: 394_000,
        soldPriceMax: 650_000,
        medianPricePerSqFt: 332.66,
        medianDaysOnMarket: 56,
        activeListings: 10,
      },
    ],
    sizes: [
      {
        label: 'Single-family homes',
        sqftMin: 1797,
        sqftMax: 6233,
        lotMin: 1101,
        lotMax: 29431,
        acresMin: '0.03',
        acresMax: '0.68',
        yearMin: 2006,
        yearMax: 2016,
      },
      {
        label: 'Townhomes',
        sqftMin: 1246,
        sqftMax: 1963,
        yearMin: 2006,
        yearMax: 2018,
      },
    ],
    notes: [
      'One additional closed sale in Serenity Shores was recorded as an apartment (condo) and is not shown in the table.',
      'The single-family count includes one Serenity Shores unit recorded as single-family. The top of the single-family price range reflects sales in The Island (Parcel 6).',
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
          text: "Fulton Ranch Homeowners Association held its 2026 annual meeting at the Serenity Shores Clubhouse, 4777 S Fulton Ranch Blvd, Chandler, AZ 85248 [1]. The association's wall update refers to walls along Chandler Heights and along Lake Drive [2].",
        },
        {
          kind: 'p',
          text: "A single official statement of the community's outer boundaries was not found in the public sources reviewed, so this guide does not list boundary streets. Closed sales matched to Fulton Ranch in the market snapshot below are recorded mostly in ZIP 85248, with one recorded in 85249.",
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: 'The Declaration of Covenants, Conditions and Restrictions for Fulton Ranch was recorded on January 14, 2005, at Recording No. 2005-0062561, according to an association Design Review Committee resolution [3]. The Declaration defines the lakes constructed by the Declarant within Fulton Ranch as part of the common area [4].',
        },
        {
          kind: 'p',
          text: 'Closed single-family sales in the 12 months ending January 2, 2027 were in homes built from 2006 to 2016, per the market snapshot below.',
        },
        { kind: 'h3', text: 'What makes Fulton Ranch distinct' },
        {
          kind: 'ul',
          items: [
            'Lakes that are part of the association common area. The master reserve study refers to the lake beds of three lakes [4][5].',
            'Named parcels with their own design themes, such as Shoreline, Monterey, Aegean Cove, Gallery, Caribbean and Mediterranean [6].',
            'The Island (Parcel 6), a gated custom home parcel with its own assessment, design guidelines and gate access policy [7][8][9].',
          ],
        },
        { kind: 'h3', text: 'Map' },
        {
          kind: 'p',
          text: 'Approximate area. The Serenity Shores Clubhouse is at 4777 S Fulton Ranch Blvd, Chandler, AZ 85248. This guide does not draw a boundary.',
        },
      ],
    },
    {
      id: 'neighborhoods',
      jump: 'Neighborhoods',
      title: 'Neighborhoods inside Fulton Ranch',
      blocks: [
        {
          kind: 'p',
          text: 'The association\'s Design Review Guidelines say: "There are seven unique neighborhoods within the Master Association, two sub-associations and one custom home neighborhood within the Community." [10]',
        },
        { kind: 'h3', text: "Parcels named in the association's paint scheme documents" },
        {
          kind: 'ul',
          items: [
            'Parcel 1 (Shoreline)',
            'Parcel 2 (Monterey)',
            'Parcel 3 (Aegean Cove)',
            'Parcel 4 (Gallery)',
            'Parcel 5 (Caribbean) and Parcel 7 (Mediterranean)',
            'Parcel 6 (The Island) [6][8]',
          ],
        },
        { kind: 'h3', text: 'The Island (Parcel 6)' },
        {
          kind: 'p',
          text: 'The Island at Fulton Ranch is Parcel 6. It has its own design guidelines, review fees and construction deposit policy, and the association adopted a gate access policy and a camera policy for Parcel 6 dated November 10, 2026 [8][9][11]. The gate policy describes vehicle and pedestrian gates and resident access by remote controls or registered mobile devices [9]. The Island reserve study lists 64 units [12]. Residents at The Island pay a different quarterly assessment, listed below [7].',
        },
        { kind: 'h3', text: 'Neighborhood associations' },
        {
          kind: 'p',
          text: 'An association resolution names Serenity Shores Condominium Association and Crescent Falls Community Association as Neighborhood Associations under the Declaration, and delegates design review decisions for property within each to those associations [3]. The 2026 annual meeting was held at the Serenity Shores Clubhouse [1].',
        },
        {
          kind: 'p',
          text: 'MLS records for the past 12 months include sales in Serenity Shores Condominium at Fulton Ranch, Crescent Falls at Fulton Ranch and Reserve at Fulton Ranch, as well as the numbered parcels.',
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
          text: 'Closed sales in the 12 months ending January 2, 2027 included single-family homes and townhomes, with townhome sales mostly in Serenity Shores. See the market snapshot for sizes, lot sizes and build years. The association does not publish a public breakdown of builders, so I do not list builders here.',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: 'All owners of lots and parcels are mandatory members of the Fulton Ranch Homeowners Association [4]. The association is managed by CCMC [2]. Exterior changes need prior written approval from the Design Review Committee, except where review has been delegated to a neighborhood association [3][10].',
        },
        {
          kind: 'p',
          text: "2026 assessments, per the association's assessments page [7]",
        },
        {
          kind: 'table',
          headers: ['Item', 'Amount'],
          rows: [
            ['Quarterly assessment', '$672'],
            ['Quarterly assessment, The Island only', '$990'],
            ['Late fee, applied on the 15th of each quarter', '$15'],
          ],
        },
        {
          kind: 'p',
          text: 'Assessments are due on the 1st of each quarter. If an assessment is not paid by the 30th of the quarter, a $100 demand fee is applied [7].',
        },
        {
          kind: 'p',
          text: "As of January 2, 2027, the association's assessments page still shows the 2026 amounts, and I did not find a posted 2027 amount. HOA dues reported in ARMLS single-family listings most often showed $672 per quarter, matching the association's published 2026 assessment. Confirm current dues and any transfer fees for a specific home in the resale disclosure packet.",
        },
        {
          kind: 'p',
          text: "The association's wall update says that, under Section 7.6 of the CC&Rs, lot owners are responsible for replacing walls between lots and association areas, between lots and public right-of-ways, and between adjacent lots. It also says replacement of walls along Chandler Heights is nearing completion and temporary shoring has been installed on walls along Lake Drive [2]. Ask for the wall inspection details when reviewing a specific home.",
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: 'The Island design guidelines cover new custom home construction on Parcel 6 [8]. I did not find a builder page advertising new production homes in Fulton Ranch. For general guidance on builder contracts, see [new construction in the East Valley](/new-construction/).',
        },
        { kind: 'market' },
        { kind: 'h3', text: 'Homes for sale and recent sales' },
        {
          kind: 'p',
          text: 'I send current Fulton Ranch listings and recent sales on request, including a breakdown by parcel. Use the two short forms below, or the [home search form](/property-search/).',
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
            'Fox Crossing Park (City of Chandler, 3572 S. Sandpiper Drive, Chandler 85248): a 5-acre park near Basha Elementary with 0.28 miles of walking paths, a basketball court, a sand volleyball court and a playground [13].',
            'Snedigar Sportsplex and Recreation Center (City of Chandler, 4500 S. Basha Road, Chandler 85248): a 90-acre facility in south Chandler with a 35,000-square-foot skate park, baseball and softball fields, soccer fields, a cricket field, playgrounds, a dog park and picnic pavilions [14].',
            'Blue Heron Park (City of Chandler, 1399 W. Lake Drive, Chandler 85248): a neighborhood park with two play structures, pavilions and 0.30 mile of walking path [15].',
          ],
        },
        {
          kind: 'p',
          text: 'These are City of Chandler parks near Fulton Ranch, not Fulton Ranch association amenities.',
        },
        { kind: 'h3', text: 'Resident amenities (not open to the public)' },
        {
          kind: 'p',
          text: 'The master association reserve study lists common area components including lakes and lake equipment, playgrounds, ramadas, bridges, trails, basketball courts and monuments [5]. The CC&Rs prohibit swimming in the lakes, except in an emergency, and prohibit boats or watercraft on the lakes except those used for lake maintenance [4].',
        },
        {
          kind: 'p',
          text: 'The association does not publish a public amenities page, so this guide does not describe access rules for the common areas. The Serenity Shores Clubhouse is named as the site of the 2026 annual meeting [1]. Ask the association or check the resale documents for amenity access in a specific parcel.',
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
          text: 'The Serenity Shores Clubhouse address falls within Chandler Unified District, according to U.S. Census Bureau geocoding with school district boundaries [16]. Chandler Unified assigns students to an attendance boundary school by street address and publishes boundary maps [17].',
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
          text: 'These are Chandler Unified schools near the Serenity Shores Clubhouse, from National Center for Education Statistics 2024-25 school location data [18]. They are not confirmed assignments.',
        },
        {
          kind: 'ul',
          items: [
            'Ira A. Fulton Elementary (4750 S Sunland Dr), prekindergarten through 6th grade',
            'Basha Elementary (3535 S Basha Rd), prekindergarten through 6th grade',
            'Chandler Traditional Academy, Independence (1405 W Lake Dr), prekindergarten through 6th grade',
            'Hamilton High School (3700 S Arizona Ave), 8th through 12th grade',
            'Bogle Junior High School (1600 W Queen Creek Rd), 7th and 8th grade',
          ],
        },
        { kind: 'h3', text: 'Charter options nearby' },
        {
          kind: 'p',
          text: 'BASIS Chandler Primary, South Campus (204 W. Chandler Heights Rd.) and BASIS Chandler (4825 S Arizona Ave) are charter schools in the same NCES data [18]. Charter schools are chosen by application and are not assigned by home address.',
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
          text: "The association's wall update refers to walls along Chandler Heights and Lake Drive [2]. The Serenity Shores Clubhouse is on S Fulton Ranch Blvd [1].",
        },
        { kind: 'h3', text: 'Nearby destinations' },
        {
          kind: 'ul',
          items: [
            'Fox Crossing Park, 3572 S. Sandpiper Drive [13]',
            'Snedigar Sportsplex, 4500 S. Basha Road [14]',
            'Hamilton High School, 3700 S Arizona Ave [18]',
            'Downtown Ocotillo, in neighboring [Ocotillo](/communities/ocotillo/)',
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
          text: "All entries were checked against a City of Chandler page or the business's own site on January 2, 2027.",
        },
      ],
      favorites: [
        {
          name: 'Fox Crossing Park',
          kind: 'City park',
          address: '3572 S. Sandpiper Drive, Chandler',
          url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/fox-crossing-park',
          schemaType: 'Park',
          note: 'A 5-acre neighborhood park with walking paths, a basketball court, sand volleyball and a playground.',
        },
        {
          name: 'Snedigar Sportsplex',
          kind: 'City sports complex',
          address: '4500 S. Basha Road, Chandler',
          url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/snedigar-sportsplex',
          schemaType: 'Park',
          note: 'A 90-acre City of Chandler sports complex with a skate park, fields, playgrounds and a dog park.',
        },
        {
          name: 'Blue Heron Park',
          kind: 'City park',
          address: '1399 W. Lake Drive, Chandler',
          url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/blue-heron-park',
          schemaType: 'Park',
          note: 'A neighborhood park with play structures, pavilions and a walking path.',
        },
        {
          name: 'Ocotillo Golf Club',
          kind: 'Golf',
          address: '3751 S. Clubhouse Drive, Chandler',
          url: 'https://ocotillogolf.com/',
          schemaType: 'GolfCourse',
          note: "A 27-hole daily-fee course in neighboring Ocotillo, with Tillo's Kitchen and Patio.",
        },
        {
          name: 'Bottle & Bean',
          kind: 'Coffee and breakfast',
          address: '2577 W Queen Creek Rd #100, Chandler',
          url: 'https://bottle-bean.com/',
          schemaType: 'CafeOrCoffeeShop',
          note: 'A coffee shop in Downtown Ocotillo that the district describes as serving coffee and breakfast.',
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
          text: 'I did not find confirmed public events inside Fulton Ranch for the coming weeks. The Chandler events below are nearby, outside Fulton Ranch. Resident-only association events are left out. Last checked against the verified events calendar on December 31, 2026.',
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
          name: 'Sonoran Sunset Series',
          heading: 'Sonoran Sunset Series (nearby, Chandler)',
          when: 'Third Thursdays, including January 21, February 18 and March 18, 2027, 6:00 PM to 7:30 PM',
          where: 'Veterans Oasis Park, 4050 E. Chandler Heights Rd.',
          cost: 'Free.',
          detail: 'Nearby, Chandler.',
          url: 'https://www.chandleraz.gov/events/sonoran-sunset-series-jaded-lotus',
          endDate: '2027-03-18T19:30:00-07:00',
          isFree: true,
          streetAddress: '4050 E. Chandler Heights Rd',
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
      question: 'Does Fulton Ranch have an HOA?',
      answer:
        'Yes. All owners of lots and parcels are mandatory members of the Fulton Ranch Homeowners Association, which is managed by CCMC. Serenity Shores Condominium Association and Crescent Falls Community Association are neighborhood associations within Fulton Ranch.',
    },
    {
      question: 'How much are Fulton Ranch HOA fees?',
      answer:
        'The association lists a 2026 assessment of $672 per quarter, or $990 per quarter for residents at The Island, due on the 1st of each quarter. As of January 2, 2027, a 2027 amount was not posted on that page. Confirm current dues and any transfer fees in the resale disclosure packet.',
    },
    {
      question: 'What is the average home price in Fulton Ranch?',
      answer: `The median sold price for single-family homes in the 12 months ending January 2, 2027 was $1,070,000 (range $490,000 to $4,625,000), based on 25 sales. Townhomes had a median sold price of $583,500, based on 10 sales. This is a small sample, so the medians can move with a few transactions. ${ARMLS_JAN_2027}`,
    },
    {
      question: 'Is Fulton Ranch gated?',
      answer:
        'The Island (Parcel 6) has vehicle and pedestrian gates and a gate access policy. The association documents reviewed do not describe the rest of Fulton Ranch as gated. Confirm access for a specific parcel before relying on it.',
    },
    {
      question: 'Can you swim or boat on the Fulton Ranch lakes?',
      answer:
        'No. The CC&Rs prohibit swimming in the lakes, except in an emergency, and prohibit boats or watercraft except those used for lake maintenance.',
    },
    {
      question: 'Which school district serves Fulton Ranch?',
      answer:
        'Fulton Ranch is in Chandler Unified School District, which assigns schools by street address. Nearby district schools include Ira A. Fulton Elementary, Basha Elementary and Hamilton High School. Confirm the assigned schools for a specific address with the district.',
    },
    {
      question: 'What is The Island at Fulton Ranch?',
      answer:
        'The Island is Parcel 6 of Fulton Ranch, a custom home parcel with its own design guidelines, gates and a separate quarterly assessment. Its reserve study lists 64 units.',
    },
  ],
  sources: [
    {
      label: 'Fulton Ranch Homeowners Association, 2026 Annual Meeting Information Pamphlet',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Annual%20Membership%20Meetings/Meeting%20Notice%20%26%20Documents/2026/2026%20Annual%20Meeting%20Information%20Pamphlet.pdf',
    },
    {
      label: 'Fulton Ranch Homeowners Association, home page wall update',
      url: 'https://www.fultonranchhoa.com/home/',
    },
    {
      label: 'Fulton Ranch Homeowners Association, Delegation of Authority to Neighborhood Associations Resolution',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Policies%20and%20Rules%20-%20Adopted/Delegation%20of%20Authority%20to%20Neighborhood%20Associations%20Resolution.pdf',
    },
    {
      label: 'Fulton Ranch Homeowners Association, CC&Rs',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Legal%20Documents%20-%20Recorded/CC%26Rs.pdf',
    },
    {
      label: 'Fulton Ranch Master Association Reserve Study, report dated November 1, 2024, fiscal year 2025',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Reserve%20Studies/_Master%20Association%20ReserveStudy_2025_02_01.pdf',
    },
    {
      label: "Fulton Ranch Homeowners Association, Documents (approved paint schemes by parcel)",
      url: 'https://www.fultonranchhoa.com/documents/',
    },
    {
      label: 'Fulton Ranch Homeowners Association, 2026 Assessments & How To Pay',
      url: 'https://www.fultonranchhoa.com/2023-assessments/',
    },
    {
      label: 'The Island at Fulton Ranch Design Guidelines',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Design%20Guidelines%20and%20Forms/The%20Island/Guidelines/The%20Island%20at%20Fulton%20Ranch%20Design%20Guidelines----compressed%20-%20Copy.pdf',
    },
    {
      label: 'Fulton Ranch Homeowners Association, Parcel 6 Gate Access Policy (dated November 10, 2026)',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Policies%20and%20Rules%20-%20Adopted/2026_11_10%20Parcel%206%20Gate%20Coe%20Policy%20Signed.pdf',
    },
    {
      label: 'Fulton Ranch Homeowners Association, Design Review Guidelines (revised June 18, 2021)',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Design%20Guidelines%20and%20Forms/Master/Guidelines/Design%20Review%20Guidelines_Revised%20June%202021.pdf',
    },
    {
      label: 'Fulton Ranch Homeowners Association, Documents (Parcel 6 camera policy, Island fee policies)',
      url: 'https://www.fultonranchhoa.com/documents/',
    },
    {
      label: 'The Island (Parcel 6) Reserve Study, February 1, 2025',
      url: 'https://www.fultonranchhoa.com/editor_upload/File/Reserve%20Studies/_The%20Island_%20Parcel%206%20ReserveStudy_2025_02_01.pdf',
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
      label: 'City of Chandler, Blue Heron Park',
      url: 'https://www.chandleraz.gov/explore/chandler-parks/guide/blue-heron-park',
    },
    {
      label: 'U.S. Census Bureau geocoder, school district geography for 4777 S Fulton Ranch Blvd, Chandler, AZ 85248',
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
    { label: 'Ocotillo Golf Club, home page', url: 'https://ocotillogolf.com/' },
    { label: 'Downtown Ocotillo, home page', url: 'https://www.dtocotillo.com' },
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
    { href: '/communities/ocotillo/', label: 'Ocotillo' },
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
