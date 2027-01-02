import { ARMLS_SOURCE_LINE, money, moneyCents, type SizeRange } from './format';
import type { CommunityGuide, MarketRow } from './types';

const singleFamily: MarketRow = {
  propertyType: 'Single-family',
  closedSales: 273,
  medianSoldPrice: 630_000,
  soldPriceMin: 385_000,
  soldPriceMax: 1_380_000,
  medianPricePerSqFt: 273.75,
  medianDaysOnMarket: 63,
  activeListings: 85,
};

const townhouse: MarketRow = {
  propertyType: 'Townhouse',
  closedSales: 12,
  medianSoldPrice: 372_250,
  soldPriceMin: 275_000,
  soldPriceMax: 395_000,
  medianPricePerSqFt: 282.45,
  medianDaysOnMarket: 57.5,
  activeListings: 3,
};

const singleFamilySize: SizeRange = {
  label: 'Single-family homes',
  sqftMin: 1332,
  sqftMax: 5260,
  lotMin: 1981,
  lotMax: 20407,
  acresMin: '0.05',
  acresMax: '0.47',
  yearMin: 2013,
  yearMax: 2025,
};

const townhouseSize: SizeRange = {
  label: 'Townhomes',
  sqftMin: 1310,
  sqftMax: 1381,
  lotMin: 1144,
  lotMax: 1452,
  yearMin: 2022,
  yearMax: 2023,
};

const hoaListings = { count: 358, median: 128, min: 102, max: 245, encore: 245 };

const priceAnswer = `The median sold price for single-family homes in the 12 months ending December 7, 2026 was ${money(singleFamily.medianSoldPrice)} (range ${money(singleFamily.soldPriceMin)} to ${money(singleFamily.soldPriceMax)}). Townhomes had a median sold price of ${money(townhouse.medianSoldPrice)} (range ${money(townhouse.soldPriceMin)} to ${money(townhouse.soldPriceMax)}). ${ARMLS_SOURCE_LINE} Prices vary by neighborhood and home type, so ask me for a neighborhood-level breakdown.`;

const hoaAnswer = `For most of Eastmark, the three master assessments total $128 per month in 2026 and $132.00 per month from January 1, 2027, per Eastmark's published fee schedules. HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoaListings.count} listings), had a median of about ${moneyCents(hoaListings.median)} per month and a range of ${moneyCents(hoaListings.min)} to ${moneyCents(hoaListings.max)} per month. Encore at Eastmark, an age-restricted (55+) section, was reported at about ${moneyCents(hoaListings.encore)} per month. Some neighborhoods add their own monthly assessment, and The Estates at Eastmark and Encore at Eastmark have separate arrangements. ${ARMLS_SOURCE_LINE} Buyers should confirm current dues and any sub-association or transfer fees with the association.`;

export const eastmark: CommunityGuide = {
  slug: 'eastmark',
  name: 'Eastmark',
  cityName: 'Mesa',
  citySlug: 'mesa',
  cityCrumbLinks: true,
  h1: 'Eastmark, Mesa, Arizona: A Local Guide',
  title: 'Eastmark, Mesa AZ: Homes and Events | Dan Shelhamer',
  description:
    'A local guide to Eastmark in Mesa, AZ: HOA costs, public parks, resident amenities, schools, nearby favorites and upcoming events, from Realtor Dan Shelhamer.',
  intro:
    'Eastmark is a master-planned community in southeast Mesa, built on land that was once the General Motors Desert Proving Grounds. This guide covers where Eastmark sits, how its homeowners associations work, which amenities are public and which are resident-only, nearby schools, places to eat, and public events. Each fact is dated and sourced at the bottom of the page.',
  cardText: 'Master-planned community in southeast Mesa, on the former General Motors Desert Proving Grounds.',
  postalCode: '85212',
  streetAddress: '5100 S. Eastmark Parkway',
  officialUrl: 'https://www.eastmark.com/',
  quickFacts: [
    { label: 'Location', value: 'Southeast Mesa, ZIP 85212' },
    { label: 'Type', value: 'Master-planned community, planned for about 3,154 acres per its 2025 disclosure statement' },
    { label: 'Developer', value: 'DMB and Brookfield Residential' },
    { label: 'HOA', value: 'Yes. Three master associations, plus neighborhood sub-associations' },
    { label: 'New homes', value: "Eastmark's own website says the final new home has been sold" },
  ],
  market: {
    scope:
      'Closed sales from December 7, 2025 to December 7, 2026, for Eastmark neighborhoods in the pull, including The Estates at Eastmark, Encore at Eastmark and Towns at Eastmark.',
    rows: [singleFamily, townhouse],
    sizes: [singleFamilySize, townhouseSize],
    notes: [
      'About 95.8% of closed sales were single-family homes and about 4.2% were townhomes. Prices vary by neighborhood and home type.',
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
          text: "Eastmark's Master Disclosure Statement, dated January 31, 2025, describes a planned multi-use community of approximately 3,154 acres in the City of Mesa, bounded by Elliot Road on the north, Williams Field Road on the south, Signal Butte Road on the east and Ellsworth Road on the west. Eastmark's own website rounds the size to 3,200 acres and says the community is convenient to the 101, 202 and the 60, with Phoenix-Mesa Gateway Airport nearby. Eastmark's Contact and Directions page lists Phoenix-Mesa Gateway at 4.3 miles and Phoenix Sky Harbor at 29 miles. Those are the developer's stated distances, not measured by this site.",
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: 'The land was originally part of the General Motors Desert Proving Grounds, a vehicle testing facility. Eastmark\'s development plan allows up to 15,000 residential dwelling units and up to 20 million square feet of non-residential space such as retail, office, civic, education and industrial uses, under a 50-year development agreement with the City of Mesa. In its words, the zoning is "form based" and aims for a connected, pedestrian-oriented community. Eastmark\'s homepage says that after 13 years of welcoming residents, the last new home has been sold.',
        },
        { kind: 'h3', text: 'Architecture and layout' },
        {
          kind: 'p',
          text: 'Eastmark is a collection of separately named neighborhoods rather than one housing style. Names that appear in Eastmark\'s official documents include Towns at Eastmark, Element at Eastmark, Everton Heights (gated), Innovation Park, Inspirian Park, The Estates at Eastmark (gated) and Encore at Eastmark (age-restricted). Homes were built by multiple builders, so styles, lot sizes and fees differ by neighborhood. The disclosure statement notes that homes near a park, school, fire station, data center or other non-residential use may experience added lighting, noise or traffic, so it is worth reading for the specific street.',
        },
        { kind: 'h3', text: 'What makes Eastmark distinct' },
        {
          kind: 'ul',
          items: [
            'A large public park. The Eastmark Great Park runs through the community and is owned and operated by the City of Mesa, so anyone can use it.',
            'Mixed uses. The disclosure statement describes retail, schools, a library, a fire station and employment uses, including data centers and a manufacturing and research campus, planned or built within the community. Buyers should read that section for any parcel near those uses.',
            'A community-run events calendar and a Saturday farmers market.',
          ],
        },
      ],
    },
    {
      id: 'neighborhoods',
      jump: 'Neighborhoods',
      title: 'Neighborhoods and enclaves inside Eastmark',
      blocks: [
        {
          kind: 'p',
          text: "Eastmark is not one neighborhood. It is a group of separately named neighborhoods, and a few of them work differently from the rest. I live in Eastmark myself, in The Estates at Eastmark, so I know these neighborhoods from living here. Here is how the named neighborhoods in Eastmark's official documents break down.",
        },
        { kind: 'h3', text: 'The Estates at Eastmark (gated)' },
        {
          kind: 'p',
          text: 'Eastmark\'s Master Disclosure Statement calls The Estates at Eastmark a "gated executive club community." It has its own homeowners association and its own club. The association\'s website lists a clubhouse with a fitness studio, fireplace, TVs and a kitchen area, plus a resort-style pool with lap lanes, a shaded play structure, outdoor fire pits and an event lawn. Its trail system connects to the club and gives access to the Eastmark Great Park. The Estates includes a mix of single-story and two-story homes; Shea Homes described its Reserves Estates at Eastmark homes, at the southwest corner of Ray Road and Signal Butte Road, as single-story floor plans on 90-foot-wide homesites.',
        },
        {
          kind: 'p',
          text: "Owners in The Estates are not members of Eastmark's three master associations. They do contribute to the Community Alliance for upkeep of the Great Park and the perimeter landscaping around The Estates. If you are comparing a home here with one elsewhere in Eastmark, check that neighborhood's Public Report for the assessments that apply.",
        },
        { kind: 'h3', text: 'Encore at Eastmark (age-restricted, 55+)' },
        {
          kind: 'p',
          text: 'Encore at Eastmark is the age-restricted neighborhood inside Eastmark, and it is not gated. The Encore association says at least one person in each home must be 55 or older, and it describes about 970 single-story homes. At the center is the Encore Club, which the association describes as a 15,000-square-foot clubhouse with a fitness center, movement studio, billiards room, arts and crafts room, library and cafe, plus a resort-style pool and spa, tennis, bocce and pickleball courts, and an event lawn. The clubhouse is at 5620 S. Encore.',
        },
        {
          kind: 'p',
          text: 'Like The Estates, Encore is not a member of the three master associations, and it has its own assessments. I wrote a short note on an assumable VA loan in Encore in my [assumable mortgage guide](/assumable-mortgages/).',
        },
        { kind: 'h3', text: 'Everton Heights (gated)' },
        {
          kind: 'p',
          text: 'Everton Heights is a gated neighborhood, listed in Eastmark\'s fee schedules as the "Everton Heights Gated Neighborhood" (Special Service Area 8). On Eastmark\'s Special Service Area map it sits north of Point Twenty-Two Boulevard, between Everton Terrace and Signal Butte Road. Homes here pay an added monthly neighborhood assessment on top of the master assessments.',
        },
        { kind: 'h3', text: 'Innovation Park (gated)' },
        {
          kind: 'p',
          text: "Innovation Park is also gated, according to Eastmark's governance page. On the Special Service Area map it is Special Service Area 1, on the south side of Ray Road between Ellsworth Road and Crismon. It also carries an added monthly neighborhood assessment.",
        },
        { kind: 'h3', text: 'Inspirian Park' },
        {
          kind: 'p',
          text: 'Inspirian Park is split into four Special Service Areas (2, 3, 4 and 9), each with its own small added monthly assessment. The map shows these areas in two clusters: one on the east side of Ellsworth Road near Inspirian Road, and one around Inspirian Parkway and Copernicus between Point Twenty-Two Boulevard and Ray Road. When Eastmark introduced Inspirian Park in 2017, it described the neighborhood as sitting directly across the street from the Eastmark Great Park, with front yard maintenance handled for owners.',
        },
        { kind: 'h3', text: 'Towns at Eastmark and Element at Eastmark' },
        {
          kind: 'p',
          text: "These two are the only neighborhoods with their own sub-associations inside the master associations. Eastmark's governance page places Towns at Eastmark on the northwest corner of Point Twenty-Two and Eastmark Parkway, and Element at Eastmark on the southwest corner of the same intersection. The 2027 assessment schedule names Lennar for Towns at Eastmark and The New Home Company for Element at Eastmark. Both add a monthly sub-association assessment on top of the master assessments.",
        },
        { kind: 'h3', text: 'The rest of Eastmark' },
        {
          kind: 'p',
          text: 'Most homes in Eastmark are outside these named areas and pay only the master assessments. Eastmark as a whole is not gated. Its disclosure statement notes that some neighborhoods have restricted access, but the community itself is not a controlled-access community.',
        },
        {
          kind: 'p',
          text: 'For a closer look at daily life here, [visit Eastmark Living, my separate guide to the community](https://eastmarkliving.com/).',
        },
        {
          kind: 'p',
          text: "If you are looking at a specific street, I can pull the neighborhood name, gate status and current assessments for that address. [Let's Talk Real Estate.](/contact/)",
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
          text: `Closed sales in the 12 months ending December 7, 2026 were mostly single-family homes (about 95.8%), with townhomes making up about 4.2% of those sales. ${ARMLS_SOURCE_LINE}`,
        },
        {
          kind: 'p',
          text: 'The 2027 assessment schedule names Lennar for Towns at Eastmark and The New Home Company for Element at Eastmark. This is not a full builder list. Brookfield Residential is a co-owner and developer of the community.',
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: 'Eastmark has three nonprofit master entities: Eastmark Community Alliance, Eastmark Residential Association and Eastmark Community Assembly. The Community Life team is run by Cohere Life, Inc. Monthly assessments listed in the official fee schedules:',
        },
        {
          kind: 'table',
          caption: 'Master assessments',
          headers: ['Item', '2026 (effective Jan 1, 2026)', '2027 (effective Jan 1, 2027)'],
          rows: [
            ['Community Alliance', '$47', '$37.90'],
            ['Residential Association', '$76', '$89.05'],
            ['Community Assembly', '$5', '$5.05'],
            ['Master total per month', '$128', '$132.00'],
          ],
        },
        {
          kind: 'p',
          text: 'Additional monthly assessments apply in some neighborhoods. For 2027 the schedule lists Towns at Eastmark at $200, Element at Eastmark at $111, Everton Heights (gated) at $50, and several Special Service Areas between $25 and $40. The Estates at Eastmark and Encore at Eastmark are not members of the Community Alliance and have their own assessments. Each buyer should review that neighborhood\'s Public Report. Sources: the 2026 and 2027 Assessment and Fee Schedules published on Eastmark\'s resident site.',
        },
        {
          kind: 'p',
          text: `HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoaListings.count} listings, including closed sales in that period and active listings as of December 7, 2026), had a median of about ${moneyCents(hoaListings.median)} per month and a range of ${moneyCents(hoaListings.min)} to ${moneyCents(hoaListings.max)} per month. That median matches the official 2026 master total of $128 per month. Encore at Eastmark, an age-restricted (55+) section that is not part of the Community Alliance and has its own assessments, was reported at about ${moneyCents(hoaListings.encore)} per month. ${ARMLS_SOURCE_LINE} Buyers should confirm current dues and any sub-association or transfer fees with the association.`,
        },
        {
          kind: 'p',
          text: 'Resale transfer costs listed in the 2027 schedule include a $300 resale transfer fee, a $75 resale disclosure fee and a recreation program fee of one half of one percent of the gross sales price plus $250. The schedule does not say which party pays. That is set in the purchase contract and by the title company.',
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: "Eastmark's official website, checked December 7, 2026, says the final new home has been sold and points to [Blossom Rock](/communities/blossom-rock/), a separate Brookfield Residential community about four miles away, for new homes from the same team. No official builder sales page advertising remaining Eastmark inventory was found that day. Resale homes can still be listed by owners. For general guidance on new-home contracts, see [new construction in the East Valley](/new-construction/).",
        },
        { kind: 'market' },
        { kind: 'h3', text: 'Homes for sale and recent sales' },
        {
          kind: 'p',
          text: 'I send current Eastmark listings and recent sales on request. Use the two short forms below, or the [home search form](/property-search/) for a multi-city search.',
        },
        {
          kind: 'p',
          text: 'My note on an assumable VA loan in Encore at Eastmark, an age-restricted (55+) neighborhood, is in the [assumable mortgage guide](/assumable-mortgages/).',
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
            'The Eastmark Great Park (City of Mesa, 5100 S. Eastmark Parkway): a splash pad (seasonal hours on the [City of Mesa page](https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Eastmark-Great-Park)), event pavilion, play structure, a lake with a stream, a fishing lake, open fields, paths and reservable ramadas. For park information call City of Mesa Parks and Recreation at (480) 644-2352.',
            'The Orange Monster: a climbing and play structure in the Great Park.',
            'discO disc golf course: 18 holes, open to the public, off Everton Terrace just south of Elliot Road. See [Eastmark\'s park page](https://www.eastmark.com/life-at-eastmark/the-great-park/) for current hours.',
            'Lighted ball fields and courts. The disclosure statement lists lighted baseball fields, a multi-purpose field, lighted basketball and volleyball courts, and dog parks in the Great Park network.',
            'Gateway Library (Mesa Public Library, 5036 S. Eastmark Parkway). See the [library\'s hours page](https://www.mesalibrary.org/about/hours-and-locations).',
            'Eastmark Farmers Market: Saturdays, 8 a.m. to noon.',
          ],
        },
        { kind: 'h3', text: 'Resident and member amenities (not open to the public)' },
        {
          kind: 'ul',
          items: [
            "The 'Mark community space: facility hours 7 a.m. to 9 p.m. daily.",
            'The Bus Stop: a resident-only community center with games, including shuffleboard, skee-ball and pool tables.',
            "Community pool at The 'Mark: more than 4,000 square feet, plus a 560-square-foot toddler pool.",
            'Access requires an approved resident amenity request, and the Resident Agreement limits non-resident guests to four per household unless a guest request is approved.',
            'Gated neighborhoods (The Estates at Eastmark, Everton Heights, Innovation Park) have their own gate access.',
          ],
        },
      ],
    },
    {
      id: 'schools',
      jump: 'Schools',
      title: 'Schools and education',
      blocks: [
        { kind: 'h3', text: 'School districts and official resources' },
        {
          kind: 'p',
          text: 'Eastmark is served by two public school districts, according to the January 2025 Master Disclosure Statement: Queen Creek Unified School District (homes south of Warner Road) and Gilbert Public Schools (homes north of Warner Road). Official sites: [Queen Creek Unified](https://www.qcusd.org/) and its [boundaries and enrollment page](https://www.qcusd.org/school-info), and [Gilbert Public Schools](https://www.gilbertschools.net/).',
        },
        { kind: 'h3', text: 'School list (names and grade levels only)' },
        {
          kind: 'p',
          text: 'From the disclosure statement dated January 31, 2025:',
        },
        {
          kind: 'ul',
          items: [
            'Queen Creek Unified: Gateway Polytechnic Academy (preschool to grade 6), Silver Valley Elementary (preschool to grade 6), Queen Creek Middle School (grades 7 to 8), Queen Creek High School (grades 9 to 12), Eastmark High School (grades 7 to 12, 9560 E. Ray Road), with an [official school site](https://ehs.qcusd.org/).',
            'Gilbert Public Schools: Canyon Rim Elementary (preschool to grade 6), Desert Ridge Junior High (grades 7 to 8), Desert Ridge High School (grades 9 to 12).',
            'Charter and private schools located in or beside the community, per Eastmark\'s directory: BASIS Mesa, Sequoia Pathfinder Academy and The Learning Experience preschool.',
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
          text: "Eastmark's own site says the community is convenient to highways 101, 202 and 60. Main east-west roads named in official documents include Elliot Road, Ray Road and Williams Field Road.",
        },
        { kind: 'h3', text: 'Airports and employment' },
        {
          kind: 'p',
          text: "Eastmark's directory lists Phoenix-Mesa Gateway Airport at 4.3 miles and Sky Harbor at 29 miles (developer figures). Employment uses inside and next to the community, including data center and manufacturing campuses, are described in the disclosure statement.",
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
          text: "All entries are inside or next to Eastmark and were checked against the business's own site or Eastmark's directory on December 7, 2026.",
        },
      ],
      favorites: [
        {
          name: 'Steadfast Diner',
          kind: 'Restaurant',
          address: '5149 S. Inspirian Pkwy, Mesa',
          url: 'https://www.steadfast-diner.com/',
          note: 'A sit-down diner whose menu uses produce grown at Steadfast Farm. Eastmark lists it among the dining options near the Great Park.',
        },
        {
          name: 'Steadfast Coffee & Farm Store',
          kind: 'Coffee and produce',
          address: '5111 S. Inspirian Pkwy, Mesa',
          url: 'https://www.steadfast-coffee.com/',
          note: 'Coffee, pastries and farm-grown produce in one stop, with outdoor seating. Hours listed as daily 7 a.m. to 7 p.m. by Eastmark.',
        },
        {
          name: 'Steadfast Farm',
          kind: 'Market farm',
          address: '5111 S. Inspirian Pkwy, Mesa',
          url: 'https://www.steadfast-farm.com/',
          note: 'A two-acre organic-practice farm that sells vegetables, flowers and eggs through its farm store and local markets.',
        },
        {
          name: 'Boca Taqueria (Eastmark)',
          kind: 'Restaurant',
          address: '10706 E. Point Twenty-Two Blvd, Suite 112, Mesa',
          url: 'https://www.bocataqueria.com/locations/eastmark',
          note: 'The Eastmark location of a Mesa and Gilbert taco restaurant, listed by Eastmark as a dining option in the community.',
        },
        {
          name: 'Eastmark Farmers Market',
          kind: 'Weekly market',
          address: 'Great Park parking lot, south of Gateway Library',
          url: 'https://www.eastmarkmarketaz.com/',
          note: 'A food-focused Saturday morning market run at the Great Park.',
        },
        {
          name: 'Gateway Library',
          kind: 'Public library',
          address: '5036 S. Eastmark Pkwy, Mesa',
          url: 'https://www.mesalibrary.org/about/hours-and-locations',
          note: 'A Mesa Public Library branch inside the community, with a THINKspot area.',
        },
        {
          name: 'The Eastmark Great Park',
          kind: 'City park',
          address: '5100 S. Eastmark Pkwy, Mesa',
          url: 'https://www.eastmark.com/life-at-eastmark/the-great-park/',
          note: 'The community\'s central park, with a splash pad, play areas, lakes and an event pavilion.',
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
          text: "Public events below were read on the organizer's own page on December 7, 2026. Resident-only events are left out.",
        },
      ],
      events: [
        {
          name: 'Jingle Jog (Eastmark Cares)',
          when: 'Saturday, December 12, 2026, 9:00 to 11:00 a.m.',
          where: 'The Eastmark Great Park, 5100 S. Eastmark Parkway, Mesa.',
          cost: '$10.00 per person wristband; see the registration page for current pricing.',
          detail:
            'A 10th annual costume-friendly fun run and walk around the Great Park. Proceeds support House of Refuge, a Mesa nonprofit that provides transitional housing.',
          url: 'https://www.eventcreate.com/e/eastmark-cares-jingle-jog-468970',
          links: [
            {
              label: 'Checkout',
              url: 'https://checkout.eventcreate.com/eastmark-cares-jingle-jog-468970/select-buy',
            },
            { label: 'Community calendar', url: 'https://residents.eastmark.com/event/jingle-jog/' },
          ],
          startDate: '2026-12-12T09:00:00-07:00',
          endDate: '2026-12-12T11:00:00-07:00',
          organizer: 'Eastmark Community Life',
          organizerUrl: 'https://residents.eastmark.com/',
          offerPrice: '10.00',
          streetAddress: '5100 S. Eastmark Parkway',
          locality: 'Mesa',
          postalCode: '85212',
          schemaDescription:
            'Tenth annual costume-friendly fun run and walk around The Eastmark Great Park. Participant wristband $10.00. See the registration page for current pricing and the meeting location.',
        },
        {
          name: 'Eastmark Farmers Market',
          heading: 'Saturday market at the Great Park',
          when: 'Saturdays, 8:00 a.m. to noon. Listed dates on the organizer\'s calendar include December 12, December 19, January 2, January 9 and January 16.',
          where: 'Great Park parking lot, just south of Gateway Library, Eastmark, Mesa.',
          cost: 'Not stated on the organizer pages.',
          detail: 'A Saturday morning market at the Great Park.',
          url: 'https://www.eastmarkmarketaz.com/',
          links: [
            {
              label: 'December 12 listing',
              url: 'https://residents.eastmark.com/event/eastmark-farmers-market-2-2/2026-12-12/',
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: 'What is the average home price in Eastmark?', answer: priceAnswer },
    { question: 'How much are Eastmark HOA fees?', answer: hoaAnswer },
    {
      question: 'Is new construction still available in Eastmark?',
      answer:
        "As of December 7, 2026, Eastmark's official website says the final new home has been sold, and no official builder sales page advertising remaining Eastmark inventory was found. Resale homes can still be listed by owners. Brookfield's separate Blossom Rock community is the new-home option the Eastmark team points to.",
    },
    {
      question: 'Is The Eastmark Great Park open to the public?',
      answer:
        "Yes. It is owned and operated by the City of Mesa. The 18-hole disc golf course is also open to the public. The 'Mark, Bus Stop and community pool are for residents with approved access.",
    },
    {
      question: 'Which school district is Eastmark in?',
      answer:
        'Two districts serve Eastmark: Queen Creek Unified School District and Gilbert Public Schools, depending on the home\'s location relative to Warner Road. Confirm the assigned schools for a specific address with the district.',
    },
    {
      question: "What are the Eastmark HOA's amenities?",
      answer:
        "Resident amenities include The 'Mark, the Bus Stop game center and a community pool, with a guest limit of four non-resident guests per household.",
    },
    {
      question: 'Where can I find events in Eastmark?',
      answer:
        "Eastmark's resident site publishes a community calendar, and the Eastmark Farmers Market runs Saturdays at the Great Park. Public events are listed above.",
    },
    {
      question: 'Is Eastmark age-restricted?',
      answer:
        "No. Eastmark as a whole is not age-restricted. Encore at Eastmark, one neighborhood within it, is an age-restricted (55+) community, per Eastmark's Master Disclosure Statement.",
    },
  ],
  sources: [
    { label: 'Eastmark homepage', url: 'https://www.eastmark.com/' },
    { label: 'Eastmark About page', url: 'https://www.eastmark.com/about-us/' },
    { label: 'Eastmark Contact and Directions', url: 'https://www.eastmark.com/contact-and-directions/' },
    {
      label: 'Eastmark Master Disclosure Statement, January 31, 2025',
      url: 'https://residents.eastmark.com/wp-content/uploads/2023/08/Eastmark-Master-Disclosure-Statement.pdf',
    },
    {
      label: '2027 Assessment and Fee Schedule',
      url: 'https://residents.eastmark.com/wp-content/uploads/2026/11/2027-Assessment-and-Fee-Schedule.pdf',
    },
    {
      label: '2026 Assessment and Fee Schedule',
      url: 'https://residents.eastmark.com/wp-content/uploads/2025/12/2026-Assessment-and-Fee-Schedule.pdf',
    },
    { label: 'Eastmark Community Governance', url: 'https://residents.eastmark.com/community-governance/' },
    {
      label: 'Eastmark Special Service Area map, revised October 1, 2026',
      url: 'https://residents.eastmark.com/wp-content/uploads/2026/10/EM_MAP_SSA_REV_10.1.2026.pdf',
    },
    {
      label: 'Everton Heights 2027 governance package',
      url: 'https://residents.eastmark.com/wp-content/uploads/2026/11/Everton-Heights-Governance-Package-2027.pdf',
    },
    {
      label: 'Innovation Park 2027 governance package',
      url: 'https://residents.eastmark.com/wp-content/uploads/2026/11/Innovation-Park-Governance-Package-2027.pdf',
    },
    { label: 'The Estates at Eastmark association website', url: 'https://estatesateastmark.org/' },
    {
      label: 'Shea Homes, Reserves Estates at Eastmark models now open, April 16, 2020',
      url: 'https://www.sheahomes.com/blog/reserves-estates-at-eastmark-models-now-open',
    },
    { label: 'Encore at Eastmark HOA website', url: 'https://encoreateastmarkhoa.org/' },
    {
      label: 'Eastmark blog, Define Your Lifestyle at Inspirian Park, January 2017',
      url: 'https://www.eastmark.com/2017/01/define-lifestyle-inspirian-park/',
    },
    { label: 'Blossom Rock', url: 'https://www.blossomrock.com/' },
    { label: 'Eastmark New Resident Resources', url: 'https://residents.eastmark.com/new-resident-resources/' },
    { label: 'The Eastmark Great Park', url: 'https://www.eastmark.com/life-at-eastmark/the-great-park/' },
    {
      label: 'City of Mesa, Eastmark Great Park',
      url: 'https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Eastmark-Great-Park',
    },
    { label: 'Eastmark Farmers Market', url: 'https://www.eastmarkmarketaz.com/' },
    { label: 'Eastmark community calendar', url: 'https://residents.eastmark.com/events/' },
    { label: 'Mesa Public Library hours and locations', url: 'https://www.mesalibrary.org/about/hours-and-locations' },
    { label: "The 'Mark", url: 'https://residents.eastmark.com/the-mark/' },
    {
      label: 'Eastmark Resident Agreement',
      url: 'https://residents.eastmark.com/wp-content/uploads/2021/11/Eastmark-Resident-Agreement.pdf',
    },
    { label: 'Steadfast Diner', url: 'https://www.steadfast-diner.com/' },
    { label: 'Steadfast Coffee', url: 'https://www.steadfast-coffee.com/' },
    { label: 'Steadfast Farm', url: 'https://www.steadfast-farm.com/' },
    { label: 'Boca Taqueria Eastmark', url: 'https://www.bocataqueria.com/locations/eastmark' },
    {
      label: 'Eastmark Cares Jingle Jog',
      url: 'https://www.eventcreate.com/e/eastmark-cares-jingle-jog-468970',
    },
    { label: 'Eastmark High School', url: 'https://ehs.qcusd.org/' },
    { label: 'Queen Creek Unified School District', url: 'https://www.qcusd.org/school-info' },
    { label: 'Gilbert Public Schools', url: 'https://www.gilbertschools.net/' },
  ],
  related: [
    { href: '/communities/mesa/', label: 'Mesa communities' },
    { href: '/communities/', label: 'All communities' },
    { href: '/communities/cadence-at-gateway/', label: 'Cadence at Gateway' },
    { href: '/communities/las-sendas/', label: 'Las Sendas' },
    { href: '/communities/blossom-rock/', label: 'Blossom Rock' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/assumable-mortgages/', label: 'Assumable mortgages' },
  ],
};
