import { ARMLS_SOURCE_LINE, money, moneyCents } from './format';
import type { CommunityGuide, MarketRow } from './types';

/**
 * Blossom Rock market figures may change soon.
 * Edit `singleFamily`, `sizes`, and `hoaListings` in this file.
 * The December 7, 2026 pull included Radiance at Superstition Vistas.
 */
const singleFamily: MarketRow = {
  propertyType: 'Single-family',
  closedSales: 205,
  medianSoldPrice: 514_990,
  soldPriceMin: 359_990,
  soldPriceMax: 1_248_967,
  medianPricePerSqFt: 249.41,
  medianDaysOnMarket: 42,
  activeListings: 89,
};

const hoaListings = { count: 294, median: 143, min: 141, max: 175 };

const priceAnswer = `The median sold price for single-family homes in the 12 months ending December 7, 2026 was ${money(singleFamily.medianSoldPrice)}, with a range of ${money(singleFamily.soldPriceMin)} to ${money(singleFamily.soldPriceMax)}. Those figures come from an ARMLS pull that also included Radiance at Superstition Vistas, a separate community in the same Superstition Vistas planning area, so they are not limited to Blossom Rock alone. New-construction starting prices on builder sites as of December 7, 2026, ranged from $365,990 at Lennar to the high $700s at Tri Pointe Homes, and change often. ${ARMLS_SOURCE_LINE}`;

export const blossomRock: CommunityGuide = {
  slug: 'blossom-rock',
  name: 'Blossom Rock',
  cityName: 'Apache Junction',
  citySlug: 'apache-junction',
  cityCrumbLinks: false,
  h1: 'Blossom Rock, Apache Junction, Arizona: A Local Guide',
  title: 'Blossom Rock, Apache Junction AZ: Homes | Dan Shelhamer',
  description:
    'A local guide to Blossom Rock in Apache Junction, AZ: HOA fees, public parks, new homes, schools and upcoming events, from Realtor Dan Shelhamer.',
  intro:
    'Blossom Rock is a new master-planned community in the City of Apache Junction, at the eastern edge of the Phoenix-Mesa metro and in view of the Superstition Mountains. Brookfield Residential is the master developer and also builds homes here. This guide covers where the community sits, how its homeowners associations and Community Facilities District work, which amenities are public and which are resident-only, current new-home offerings, nearby schools, places to go, and public events. Each fact is dated and sourced at the bottom of the page.',
  cardText: 'A new master-planned community in Apache Junction, developed by Brookfield Residential, with new homes still for sale.',
  postalCode: '85120',
  streetAddress: '10075 Dutchman Dr',
  officialUrl: 'https://www.blossomrock.com/',
  quickFacts: [
    {
      label: 'Location',
      value: 'City of Apache Junction, Pinal County, Arizona, ZIP 85120. The developer places it at Ray Road and Ironwood Road.',
    },
    { label: 'Type', value: 'Master-planned community still under construction, with new homes for sale' },
    {
      label: 'Developer',
      value: 'Brookfield Residential, in a joint venture with North America Sekisui House, LLC (NASH), and managed by Brookfield Residential',
    },
    {
      label: 'HOA',
      value: 'Yes. Three master associations plus special service areas in some neighborhoods. Combined master assessments are $143 per month in 2026 and $157 per month from January 1, 2027.',
    },
    {
      label: 'New homes',
      value: 'Yes. The official builders page lists nine builders. One of them, DRB Homes, is still marked coming soon.',
    },
  ],
  market: {
    scope:
      'Closed sales from December 7, 2025 to December 7, 2026, and active listings as of December 7, 2026, for parcels in the Superstition Vistas match used for this pull. That match included Blossom Rock Phase 1 through 3, Inspiration, Discovery, Cottages, Premier, Horizon, Signature, Parcel A1, and Radiance at Superstition Vistas. Official community materials treat Radiance as a separate D.R. Horton community in the same Superstition Vistas planning area, not as part of Blossom Rock. The figures below therefore cover both communities, not Blossom Rock alone.',
    rows: [singleFamily],
    sizes: [
      {
        label: 'Homes',
        lead: 'Those homes ranged',
        sqftMin: 969,
        sqftMax: 3835,
        lotMin: 2998,
        lotMax: 12695,
        yearMin: 2024,
        yearMax: 2026,
      },
    ],
    notes: [
      'All 205 closed sales in this period were single-family homes, and most were new builder deliveries. No townhouse or condo sales appeared in the pull. Prices vary by neighborhood, builder, and home type.',
      "New-construction prices on this page are builder asking or starting prices, not ARMLS sold prices. The developer's March 21, 2026 blog said the community had surpassed 500 home sales and welcomed almost 1,000 residents by that date. That figure is not a current count, and it is not the same as the 12-month ARMLS closed-sales total above. The 2027 governance package says about 300 additional homes are expected to close in 2027.",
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
          text: 'Blossom Rock is in the City of Apache Junction, Arizona. The official community site describes it as a new-home community on the easternmost edge of the Phoenix-Mesa metropolitan area, at the intersection of Ray Road and Ironwood Road, with model-home signs along the streets. The Visit Us page lists the community address as 10075 Dutchman Dr, Apache Junction, AZ 85120.',
        },
        {
          kind: 'p',
          text: "Blossom Rock is one of the first two master-planned communities in Superstition Vistas, a large planning area in north-central Pinal County on land associated with the Arizona State Land Department. Brookfield's Superstition Vistas page says those first two communities, Blossom Rock and Radiance at Superstition Vistas (by D.R. Horton), sit on a 2,783-acre parcel in Apache Junction, close to the eastern Mesa border, just south of Elliot Road, west of Meridian Road, east of Idaho Road, and north of Ray Road. That 2,783-acre figure is for the parcel that contains both communities, not a published size for Blossom Rock alone. This page does not state a standalone acreage for Blossom Rock, because no official Blossom Rock-only figure was found. Official materials treat Radiance as a separate community. The market snapshot later on this page uses an ARMLS Superstition Vistas match that included Radiance, so those figures are not limited to Blossom Rock alone.",
        },
        { kind: 'h3', text: 'History and development' },
        {
          kind: 'p',
          text: "The developer's March 2026 community blog says Blossom Rock opened in April 2024. A January 2026 recap marked the community's first year and described 2025 as the year Painted Sky Park was recognized and The Dutch Clubhouse and Pool Pavilion opened. As of December 7, 2026, new homes are still being sold, additional parks and trails are planned, and a public charter school is under construction for a fall 2027 opening.",
        },
        {
          kind: 'p',
          text: 'The official About page describes a planned mix of residential neighborhoods, three community parks, dozens of neighborhood parks, a community school, miles of trails, community buildings, lakes, and indoor and outdoor gathering spaces. The same page says homes are a modern take on the traditional ranch, with entry- to estate-level, attached and detached single-family options from a variety of builders.',
        },
        { kind: 'h3', text: 'Architecture and layout' },
        {
          kind: 'p',
          text: 'The developer markets a "transformative ranch" design approach. Floor plans on the official builders and tour pages include one-story and two-story homes, and some neighborhoods use auto-court, green-court, or wide, shallow-lot layouts that appear as special service areas in the association documents. Official park pages say neighborhoods, streets, and blocks are organized around a central roadway and linear park, and that homes are meant to be within two blocks of a neighborhood park.',
        },
        { kind: 'h3', text: 'What makes Blossom Rock distinct' },
        {
          kind: 'ul',
          items: [
            'It is a new master-planned community in Apache Junction from the Brookfield team that also developed [Eastmark](/communities/eastmark/) in southeast Mesa. Eastmark\'s website now points new-home shoppers to Blossom Rock.',
            'Painted Sky Park, the first of three planned community parks, is a 16-acre public park with a lake, playgrounds, game courts, and a dog park.',
            'The Dutch Clubhouse and Pool Pavilion, at the lake in Painted Sky Park, is a resident-only clubhouse and pool that is now open.',
            'New homes are for sale from multiple builders, with published starting prices (as of December 7, 2026) that range from the mid-$300,000s at Lennar to the high $700,000s at Tri Pointe Homes, which marks its neighborhood a final opportunity.',
            'Great Hearts Blossom Rock, a tuition-free public charter school, broke ground in 2026 and is planned to open in fall 2027.',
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
          text: 'Blossom Rock is still being built, so much of the housing stock is new construction from 2024 onward. The official FAQ also refers to attached and detached single-family options, and the Superstition Vistas page mentions multifamily homes as part of the planned mix. This page does not claim that multifamily homes are currently for sale, because that was not verified on a current builder listing.',
        },
        {
          kind: 'p',
          text: 'In the 12 months ending December 7, 2026, every closed sale in the ARMLS pull described in the market snapshot was a single-family home, and most were new builder deliveries. The pull also included Radiance at Superstition Vistas, a separate D.R. Horton community in the same planning area, so the size ranges in the snapshot are not limited to Blossom Rock alone.',
        },
        {
          kind: 'p',
          text: "Current builder-published plan ranges, as of December 7, 2026, go from Lennar plans as small as 969 square feet up through larger Richmond American and Shea Homes plans in the 3,000- to 3,800-square-foot range. Lot sizes vary by neighborhood. Tri Pointe Homes says its 70 homesites average 9,450 square feet.",
        },
        { kind: 'h3', text: 'HOA' },
        {
          kind: 'p',
          text: "Every owner is part of a community association structure made up of three nonprofit entities, all listed on the association's published fee schedules and governance pages:",
        },
        {
          kind: 'ul',
          items: [
            'Blossom Rock Community Alliance, Inc., which the resident governance page says preserves commercial, parkway, and perimeter landscaping and maintenance.',
            'Blossom Rock Residential Association, Inc., which the same page says maintains community landscape and neighborhood standards.',
            'Blossom Rock Community Assembly, Inc., which the same page says organizes community events, programs, and volunteer activities.',
          ],
        },
        {
          kind: 'p',
          text: 'The community is managed by Cohere Life, Inc. Assessments are due on the 1st of the month and are late after the 15th, with a $15 late fee assessed on the 16th. Payments can be made through the association portal. The payment mailing address is Blossom Rock Residential Association, P.O. Box 64685, Phoenix, AZ 85082. The association does not accept in-person payments.',
        },
        {
          kind: 'p',
          text: 'Master assessments (all residential lots), from the official Assessment and Fee Schedule:',
        },
        {
          kind: 'ul',
          items: [
            '2026, adopted November 19, 2025, effective January 1, 2026: Alliance $64, Residential Association $67, and Assembly $12, for a combined $143 per month.',
            '2027, adopted November 18, 2026, effective January 1, 2027: Alliance $70, Residential Association $74, and Assembly $13, for a combined $157 per month, an increase of $14 per month or $168 per year.',
          ],
        },
        {
          kind: 'p',
          text: 'The 2027 governance package letter says the boards approved those 2027 rates on November 18, 2026. The PDF cover still shows a "DRAFT" stamp, while the fee schedule itself is marked adopted. This page uses the adopted schedule figures.',
        },
        {
          kind: 'p',
          text: 'Special service area assessments are in addition to the master total, and apply only to certain neighborhoods:',
        },
        {
          kind: 'ul',
          items: [
            'Auto Courts: $30 per month in 2026, $36 per month in 2027.',
            'Green Courts: $35 per month in 2026, $42 per month in 2027.',
            'Wide Shallow: $27 per month in 2026, $32 per month in 2027.',
            'The Beak (Phase 8, Parcel 1) only, beginning in the 2027 schedule: a FisionX bulk internet service assessment of $49.99 per month, plus taxes, governmental fees, and a 3% administration fee. This is not a community-wide charge.',
          ],
        },
        {
          kind: 'p',
          text: 'Resale transfer fees on the official schedules include a $300 resale transfer fee, a $75 resale disclosure fee, a Community Recreation Program fee of one-half of 1% of the gross sales price plus $250, and two months of prepaid master assessments collected at closing ($286 in 2026, $314 in 2027). Other fees can apply. Buyers and sellers should request the current association resale package.',
        },
        {
          kind: 'p',
          text: 'The developer\'s public FAQ still says monthly HOA fees "will start at $130 a month." That matches the 2025 master rate described in the 2026 governance letter, before the January 2026 increase to $143. Do not use $130 as the current fee.',
        },
        {
          kind: 'p',
          text: `HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoaListings.count} listings, including closed sales in that period and active listings as of December 7, 2026), were billed monthly. Those listings showed a median of ${moneyCents(hoaListings.median)} per month and a range of ${moneyCents(hoaListings.min)} to ${moneyCents(hoaListings.max)} per month, and they reported a single fee with no sub-association. The median matches the official 2026 combined master assessment of $143 per month. The association's published fee schedules, described above, also list special service area assessments in some neighborhoods and a 2027 bulk internet assessment on one parcel. ${ARMLS_SOURCE_LINE} Buyers should confirm current dues, any special service area assessment, and transfer fees with the association.`,
        },
        { kind: 'h3', text: 'Community Facilities District' },
        {
          kind: 'p',
          text: 'Homes in Blossom Rock are also in Superstition Vistas Community Facilities District No. 2 (SVCFD2), a special-purpose district of the City of Apache Junction established October 5, 2021. The City Council serves as the district board. The city says it has no liability for the district\'s debt.',
        },
        {
          kind: 'p',
          text: "On the city's official SVCFD #2 page, as of December 7, 2026:",
        },
        {
          kind: 'ul',
          items: [
            'Operations and maintenance are covered by a rate that is currently $0.30 per $100 of net assessed value, as calculated by the Pinal County Assessor. The city says this tax will continue indefinitely.',
            'The target tax rate for general obligation debt is $5.00 per $100 of net assessed limited property value, and may be adjusted annually. The city says this tax is anticipated to continue indefinitely, and at least until 25 years after the last Superstition Vistas infrastructure is acquired from a developer.',
            'These charges appear on the Pinal County property tax statement as "SUPERSTITION VISTAS CFD #2".',
            'A special assessment may also appear under the levy type "PLOT". The city does not publish a single lot-level payoff amount on that page. Special assessments can be prepaid (the current year\'s billed installment is not included in a payoff). Prepaying the special assessment does not remove the property from the district\'s ad valorem tax. Payoff quotes: customercare@nbsgov.com or NBS at 1-800-676-7516.',
            'Questions: CFD@apachejunctionaz.gov or (480) 474-5066. The FY 2026/27 budget is posted as Resolution No. SVCFD2 2026-11.',
          ],
        },
        {
          kind: 'p',
          text: "This tax is in addition to HOA assessments and regular property taxes. Amounts vary by assessed value and by lot. Confirm the current tax bill for a specific address with the Pinal County Treasurer and the city's CFD page.",
        },
        { kind: 'h3', text: 'New construction' },
        {
          kind: 'p',
          text: 'New homes are actively for sale. On December 7, 2026, the [builders and models page](https://www.blossomrock.com/builders-models/) listed nine builders. Plan sizes on that page and current starting prices on each builder\'s official community page are below. Builder prices, incentives, and availability change often. Confirm details with the builder before relying on a number. Base prices generally do not include lot premiums, upgrades, or closing costs.',
        },
        {
          kind: 'ul',
          items: [
            'Lennar. Official community page: actively selling, priced $365,990 to $550,990, with 38 homes shown as available. Collections: Cottage from $365,990, Premier from $438,990, Inspiration from $471,990, and Discovery from $497,990. Sales address listed: 10183 S. Gidiyup Trail, Apache Junction, AZ 85120. [Lennar](https://www.lennar.com/new-homes/arizona/phoenix/apache-junction/blossom-rock).',
            'Brookfield Residential. Official Blossom Rock builder page: Wildflower Collection from the low $400s, Laurel Collection from the high $400s, and Mariposa Collection from the mid $500s. Sales office: 10078 Gold Stone Trail, Apache Junction, AZ 85120, (480) 637-5754. Model hours on that page: daily 10 a.m. to 6 p.m., Wednesdays 2 p.m. to 6 p.m., or a self-guided tour. [Brookfield Residential](https://www.blossomrock.com/builders-models/brookfield-residential/).',
            'Meritage Homes, Reserve Series. Official Meritage page: priced from $469,990. Sales office listed as 494 W. Rock Needle Trl, Apache Junction, AZ (the page prints ZIP 85140). Phone (602) 851-9425. [Meritage](https://www.meritagehomes.com/state/az/phoenix/blossom-rock-reserve-series).',
            'Pulte Homes. Official Pulte page: starting from $484,990, with plan sizes listed from 1,671 to 3,344 square feet. [Pulte](https://www.pulte.com/homes/arizona/phoenix/apache-junction/blossom-rock-211220).',
            'Richmond American Homes. Official collection pages, starting prices as of December 7, 2026: Fusion from $452,990 (10066 S. Canyon Trail); Portfolio from $527,990 (359 W. Windlass Way); Sanctuary from $684,990 (9461 S. Reavis Ranch Trail). A Retreat collection is also shown among community model listings. This page does not include a starting price for Retreat. [Fusion](https://www.richmondamerican.com/arizona/phoenix-new-homes/apache-junction/fusion-at-blossom-rock/), [Portfolio](https://www.richmondamerican.com/arizona/phoenix-new-homes/apache-junction/portfolio-at-blossom-rock/), [Sanctuary](https://www.richmondamerican.com/arizona/phoenix-new-homes/apache-junction/sanctuary-at-blossom-rock/).',
            'Shea Homes, Emblem at Blossom Rock. Official Shea page: priced from $668,990, plans about 2,654 to 3,507 square feet, 3 to 6 bedrooms. Model addresses on the community tour list include 9790 and 9788 S. Miners Run Trail. [Shea Homes](https://www.sheahomes.com/new-homes/arizona/phoenix-area/apache-junction/emblem-at-blossom-rock).',
            'Tri Pointe Homes. Official page: "Final Opportunity," priced from the high $700s, single-story homes on 70 homesites averaging 9,450 square feet. Three move-in-ready homes were listed at $791,251, $798,975, and $874,957. Community address: 698 W. Ridge Rd., Apache Junction, AZ 85120. [Tri Pointe](https://www.tripointehomes.com/az/phoenix-metro/blossom-rock).',
            'Risewell Homes. The Blossom Rock homepage says the Legacy Collection is now open. The official builder page lists models at 1159 W. Boulder Canyon Trail, Apache Junction (the page prints ZIP 85140), (480) 483-2100, with hours daily 10 a.m. to 5 p.m. and Wednesdays 1 p.m. to 5 p.m. The community builders page lists plans from 1,894 to 2,551 square feet. No public starting price was posted on that builder page as of December 7, 2026. [Risewell](https://www.blossomrock.com/builders-models/risewell-homes/).',
            'DRB Homes. Listed on the official builders page (1,763 to 3,051 square feet), but the builder\'s Blossom Rock page still shows "Coming Soon" and an interest-list prompt as of December 7, 2026. [DRB Homes](https://www.blossomrock.com/builders-models/drb-homes/).',
          ],
        },
        {
          kind: 'p',
          text: 'The community tour page describes 30 model homes from 8 builders. That count can lag the builder list. The Superstition Vistas page lists community sales hours as daily 10 a.m. to 6 p.m., Wednesdays 12 p.m. to 6 p.m., at 10075 S. Dutchman Dr., (480) 360-4227, info@blossomrock.com. Those hours differ from some individual builder pages, so confirm with the builder you plan to visit.',
        },
        {
          kind: 'p',
          text: 'For general guidance on new-home contracts, see [new construction in the East Valley](/new-construction/).',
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
            "Painted Sky Park: the first of three planned community parks. The official park page calls it a 16-acre public park. Amenities listed by the developer include a 1.5-acre catch-and-release fishing lake, the 3.5-acre Miner's Run Adventure Playground (tree house, rope bridges, slides, swings, and climbing features), a smaller-kids' playground with a dirt trike track, a central plaza, game courts (bocce, cornhole, outdoor chess, and ping-pong), and Ruff Ranch Dog Park with three areas for activity, agility, and socialization, plus shaded seating. The 2024 amenities brochure also describes restrooms, shaded ramadas, and lakeside barbecue space, and states that Painted Sky Park is an inclusive space open to the public, with two more community parks to come. The City of Apache Junction has used 10109 S. Dutchman Dr. and 10200 S. Picacho Trail as event addresses at this park.",
            'Neighborhood and linear parks: official pages describe a planned system of three community parks, linear parks, and dozens of neighborhood parks. A March 2026 developer blog named two linear parks, Ridgeline Trail and Ironwood Trail, and seven neighborhood parks then coming online: Oro Canyon Park, Officer Facio Park, Fremont Park, Sombrero Butte Park, Reavis Run, Galena Park, and Treasure Park, for a total of 12 neighborhood parks at that time. The official parks page also refers to a central linear park called Blossom Rock Trail. This page does not describe those smaller parks as open.',
            'Future community parks: two additional community parks are planned. They are not described as open.',
          ],
        },
        { kind: 'h3', text: 'Resident and member amenities (not open to the public)' },
        {
          kind: 'ul',
          items: [
            'The Dutch Clubhouse and Pool Pavilion: now open, and described on the official site as a resident-only retreat of about 8,000 square feet at the lake in Painted Sky Park. The page describes an indoor gathering space and open-air pavilion, a two-way fireplace, TVs, a great room, a gallery wall, a main pool, a kids\' pool, lawns, shade, restrooms, and outdoor showers.',
            'Access is limited to members in good standing (or their tenants) of the Blossom Rock Residential Association, and to invited non-resident guests accompanied by a resident, per the Resident Access Pass Agreement and Amenity Guidelines, revised May 7, 2025. That agreement limits each household to four non-resident guests unless an Amenity Guest Request Form is submitted at least 72 hours in advance and approved. It also lists initial pool hours as 8 a.m. to 8 p.m. daily, with no lifeguard on duty. The agreement calls those hours initial.',
            'Amenity access passes: the 2026 fee schedule allowed a maximum of two courtesy cards per lot. The 2027 schedule allows a maximum of three passes per lot, with the first and second supplied as a courtesy and additional passes at $25.',
            'Prospective buyers can ask a builder about touring The Dutch while visiting models. A public community tour arranged through this site does not include resident-only amenities.',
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
          text: 'The official Blossom Rock FAQ states that the community is located within the Apache Junction School District, formally Apache Junction Unified School District (AJUSD). Official district resources: [district homepage](https://www.ajusd.org/), [school directory](https://www.ajusd.org/school-directory), [Find Your School](https://www.ajusd.org/find-your-school), and [school boundaries](https://www.ajusd.org/boundary-map).',
        },
        {
          kind: 'p',
          text: 'This page does not assign a specific elementary school to Blossom Rock. Boundaries depend on the exact address and can change. Confirm the assigned schools and enrollment eligibility directly with AJUSD.',
        },
        { kind: 'h3', text: 'School list (names and grade levels only)' },
        {
          kind: 'p',
          text: "AJUSD schools, from the district's official directory (addresses as published there):",
        },
        {
          kind: 'ul',
          items: [
            '[The Early Learning Center](https://tlc.ajusd.org) (early childhood), 550 S. Ironwood Drive, Apache Junction, AZ 85120.',
            '[The Classical Academy at Superstition Mountain](https://casm.ajusd.org), 550 S. Ironwood Drive, Apache Junction, AZ 85120.',
            '[Desert Vista Elementary](https://dves.ajusd.org), 3701 E. Broadway Avenue, Apache Junction, AZ 85119.',
            '[Four Peaks Elementary](https://fpes.ajusd.org), 1785 N. Idaho Rd., Apache Junction, AZ 85119.',
            '[Peralta Trail Elementary](https://ptes.ajusd.org), 10965 E. Peralta Rd., Gold Canyon, AZ 85118.',
            '[Cactus Canyon Junior High](https://ccjh.ajusd.org), 801 W. Southern Ave., Apache Junction, AZ 85120.',
            '[Apache Junction High School](https://ajhs.ajusd.org), 2525 S. Ironwood Drive, Apache Junction, AZ 85120.',
          ],
        },
        { kind: 'h3', text: 'Nearby charter schools' },
        {
          kind: 'p',
          text: 'American Leadership Academy, Radiance (ALA Radiance) is a tuition-free public charter school serving PreK through 12 on one campus near Warner and Meridian roads, at 3301 West Warner Road, Apache Junction, AZ 85120. Official site: [ALA Radiance](https://www.alaschools.org/az/radiance). [Blossom Rock\'s What\'s Nearby page](https://www.blossomrock.com/visit-us/whats-nearby/) lists it about 2 miles from the community.',
        },
        {
          kind: 'p',
          text: 'Charter schools have their own enrollment and are not assigned by address, so families should check enrollment with the school.',
        },
        { kind: 'h3', text: 'Charter school planned inside the community' },
        {
          kind: 'p',
          text: 'Great Hearts Blossom Rock is a tuition-free public charter school planned to open in fall 2027, serving grades K-5, with plans described by the developer to expand through eighth grade over time. Great Hearts\' official academy site lists a future address of 10100 South Miners Run Trail, Apache Junction, AZ 85120, and says the school will be accessible to families in Apache Junction and the far East Valley. A Great Hearts enrollment page states that, as a public charter, it welcomes students from all communities, not only Blossom Rock residents. Open enrollment for new families for the 2027-28 school year runs from November 2, 2026, through December 31, 2026, per Great Hearts Arizona and the community homepage. Official sites: [Great Hearts Blossom Rock](https://blossomrock.greatheartsamerica.org/) and [enrollment](https://enrollaz.greatheartsamerica.org/blossom_rock). Enrollment is not automatic for community residents. Confirm applications and offers with Great Hearts.',
        },
        {
          kind: 'p',
          text: "The developer's schools page says Great Hearts owns a 5.4-acre parcel in the community. A June 2026 Blossom Rock blog says Brookfield Residential donated a five-acre site, and that groundbreaking had taken place. Those are the developer's figures.",
        },
        {
          kind: 'p',
          text: 'Charter, private, and other nearby public schools appear on the developer\'s "What\'s Nearby" list with driving distances the developer provides. Proximity is not the same as assignment. Do not treat that list as a school assignment guide.',
        },
        {
          kind: 'note',
          text: 'School assignments and charter offers depend on the exact address, grade, and application rules, and can change. Confirm enrollment eligibility with the district or the charter.',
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
          text: 'The developer places Blossom Rock at Ray Road and Ironwood Road, and says the community has easy access to most major freeways. The Superstition Vistas page and the model-tour page specifically mention US 60 and State Routes 202 and 24. These are the developer\'s statements, not independently timed routes.',
        },
        { kind: 'h3', text: 'Airports, employment and hospitals' },
        {
          kind: 'p',
          text: "Distances below are the developer's stated figures from the official FAQ and What's Nearby pages, which do not always match each other. They are not measured by this site.",
        },
        {
          kind: 'ul',
          items: [
            "Phoenix-Mesa Gateway Airport: 8 miles on the FAQ, 10 miles on What's Nearby.",
            "Phoenix Sky Harbor International Airport: 33.5 miles on What's Nearby.",
            'Banner Goldfield Medical Center, 2050 W. Southern Ave., Apache Junction, AZ 85120, (480) 733-3300: about 6 miles on the developer\'s list. [Hospital page](https://www.bannerhealth.com/locations/apache-junction/banner-goldfield-medical-center).',
            "The developer's list also names Dignity Health Arizona General Hospital Mesa, Banner Ironwood Medical Center, and Mountain Vista Medical Center, among other clinics, with distances the developer provides. Confirm hours and services with each hospital.",
          ],
        },
        {
          kind: 'p',
          text: "Nearby shopping areas the developer lists include Superstition Gateway, Queen Creek Marketplace, Costco Queen Creek, Superstition Springs Mall, and San Tan Village. Confirm hours on each retailer's or center's own site.",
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
          text: 'These are independently checked destinations near Blossom Rock, not a complete directory. Descriptions are original. Hours and prices change. Confirm on the official site before you go.',
        },
      ],
      favorites: [
        {
          name: 'Painted Sky Park',
          kind: 'Public park',
          address: 'In Blossom Rock',
          url: 'https://www.blossomrock.com/life-at-blossom-rock/painted-sky-park/',
          note: 'A 16-acre public park with a fishing lake, playgrounds, game courts, and Ruff Ranch Dog Park, at the heart of Blossom Rock.',
        },
        {
          name: 'Lost Dutchman State Park',
          kind: 'State park',
          address: 'Near Apache Junction, outside the community',
          url: 'https://azstateparks.com/lost-dutchman',
          note: "Arizona State Parks site below the Superstition Mountains, with hiking trails, day-use areas, camping, and a seasonal program calendar. The park's page lists entrance fees of $10.00 per vehicle for one person and $20.00 per vehicle for two to four people, and trail hours of 6 a.m. to 8:00 p.m. The developer lists it about 13.5 miles away.",
          locality: 'Apache Junction',
        },
        {
          name: 'Goldfield Ghost Town',
          kind: 'Attraction',
          address: '4650 N. Mammoth Mine Rd., Apache Junction, AZ 85119',
          url: 'https://goldfieldghosttown.com/',
          note: 'A historic mining-town attraction on the Apache Trail (SR 88), with shops, a museum, mine and train tours, and gunfighter shows. Merchants 10 a.m. to 5 p.m. Train and mine tours 10 a.m. to 5 p.m., seven days a week, as posted on December 7, 2026. Phone (480) 983-0333.',
          locality: 'Apache Junction',
        },
        {
          name: 'Queen Creek Olive Mill',
          kind: 'Mill and dining',
          address: 'Queen Creek, outside the community',
          url: 'https://www.queencreekolivemill.com/',
          note: 'A working olive mill with a shop, dining, tours, and events. Confirm hours and tour times on that site. The developer lists it about 9 miles away.',
          locality: 'Queen Creek',
        },
        {
          name: 'Schnepf Farms',
          kind: 'Farm',
          address: '24810 S. Rittenhouse Rd., Queen Creek, AZ 85142',
          url: 'https://www.schnepfchristmas.com/',
          note: 'The farm\'s Christmas celebration, with lights, a train ride, ice skating, hayrides, and seasonal activities, runs from November 27 through December 27, 2026 (Thursday through Sunday, then daily December 21 to 27, closed December 25).',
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
          text: 'Only events verified on an official organizer or city page are listed. Resident-only association events are not shown as public events. Nearby events outside Blossom Rock are labeled as such. Last verified December 7, 2026.',
        },
        { kind: 'h3', text: 'In or at Blossom Rock' },
      ],
      events: [
        {
          name: 'Photos with Santa Paws (Painted Sky Dog Park)',
          when: 'Saturday, December 19, 2026, 10:00 a.m. to 12:00 p.m. A second session the same day, 2:00 p.m. to 4:00 p.m., is at Dutchman Dog Park, 247 E. Superstition Blvd., Apache Junction, which is outside the community.',
          where: 'Painted Sky Dog Park, 10200 S. Picacho Trail, Apache Junction.',
          cost: 'Free. No registration required.',
          detail: 'The city listing invites people to bring a dog for a free photo with Santa. The city page misspells the park as "Pained Sky." Host: City of Apache Junction.',
          url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2646',
          startDate: '2026-12-19T10:00:00-07:00',
          endDate: '2026-12-19T12:00:00-07:00',
          isFree: true,
          organizer: 'City of Apache Junction',
          organizerUrl: 'https://www.apachejunctionaz.gov/',
          streetAddress: '10200 S. Picacho Trail',
          locality: 'Apache Junction',
          schemaDescription: 'Free photos with Santa for dogs and their people at Painted Sky Dog Park in Blossom Rock. No registration required.',
        },
        {
          name: 'Cops and Bobbers (Painted Sky Park)',
          when: 'Tuesday, December 22, 2026, 10:00 a.m. to 11:30 a.m.',
          where: 'Painted Sky Park, 10109 S. Dutchman Dr., Apache Junction (ZIP printed as 85119 on the city calendar).',
          cost: 'Free. Registration is encouraged.',
          detail: 'The city describes a free winter-break morning of fishing with officers. Fishing gear is provided. Host: Apache Junction Police Department, listed on the City of Apache Junction calendar.',
          url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2647',
          links: [
            {
              label: 'Registration',
              url: 'https://secure.rec1.com/AZ/apache-junction-parks-recreation-az/catalog?filter=c2VhcmNoPTQ1NTQzMDQ=',
            },
          ],
          startDate: '2026-12-22T10:00:00-07:00',
          endDate: '2026-12-22T11:30:00-07:00',
          isFree: true,
          organizer: 'Apache Junction Police Department',
          organizerUrl: 'https://www.apachejunctionaz.gov/',
          streetAddress: '10109 S. Dutchman Dr.',
          locality: 'Apache Junction',
          schemaDescription: 'Free winter-break fishing morning at Painted Sky Park, hosted by the Apache Junction Police Department. Registration is encouraged.',
        },
        {
          name: 'Movie in the Park: The Santa Clause 2 (outside Blossom Rock)',
          when: 'Saturday, December 12, 2026, 7:00 p.m. to 9:00 p.m. The film is listed as starting at 7:00 p.m.',
          where: 'Flatiron Community Park, 100 N. Apache Trail, Apache Junction, AZ 85119. Outside Blossom Rock.',
          cost: 'See the city calendar.',
          detail: 'Hosted by City of Apache Junction Parks.',
          url: 'https://www.apachejunctionaz.gov/Calendar.aspx',
          startDate: '2026-12-12T19:00:00-07:00',
          endDate: '2026-12-12T21:00:00-07:00',
          organizer: 'City of Apache Junction',
          organizerUrl: 'https://www.apachejunctionaz.gov/',
          streetAddress: '100 N. Apache Trail',
          locality: 'Apache Junction',
          postalCode: '85119',
        },
        {
          name: 'Photos with Santa (outside Blossom Rock)',
          when: 'Friday, December 18, 2026, 3:00 p.m. to 6:00 p.m.',
          where: 'Apache Junction Multi-Generational Center, 1035 N. Idaho Rd., Apache Junction, AZ 85119. Outside Blossom Rock.',
          cost: 'Free, with required pre-registration for a one-hour window (3 to 4, 4 to 5, or 5 to 6 p.m.). Bring your own camera.',
          detail: 'A city photos-with-Santa session.',
          url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2645',
          startDate: '2026-12-18T15:00:00-07:00',
          endDate: '2026-12-18T18:00:00-07:00',
          isFree: true,
          organizer: 'City of Apache Junction',
          organizerUrl: 'https://www.apachejunctionaz.gov/',
          streetAddress: '1035 N. Idaho Rd.',
          locality: 'Apache Junction',
          postalCode: '85119',
        },
        {
          name: 'Santa Stories (outside Blossom Rock)',
          when: 'Saturday, December 19, 2026, 10:00 a.m. to 12:00 p.m.',
          where: 'Apache Junction Public Library, 1177 N. Idaho Rd., Apache Junction, AZ 85119. Outside Blossom Rock.',
          cost: 'See the city calendar.',
          detail: 'The city calendar describes a holiday puppet show and a story read by Santa, with a visit afterward.',
          url: 'https://www.apachejunctionaz.gov/Calendar.aspx',
          startDate: '2026-12-19T10:00:00-07:00',
          endDate: '2026-12-19T12:00:00-07:00',
          organizer: 'City of Apache Junction',
          organizerUrl: 'https://www.apachejunctionaz.gov/',
          streetAddress: '1177 N. Idaho Rd.',
          locality: 'Apache Junction',
          postalCode: '85119',
        },
        {
          name: 'Christmas at Schnepf Farms (outside Blossom Rock)',
          when: 'November 27 through December 27, 2026. See the Schnepf Farms listing under local favorites.',
          where: 'Schnepf Farms, 24810 S. Rittenhouse Rd., Queen Creek, AZ 85142. Outside Blossom Rock.',
          cost: 'Ticketed. See the organizer.',
          detail: 'A seasonal event in Queen Creek.',
          url: 'https://www.schnepfchristmas.com/',
          streetAddress: '24810 S. Rittenhouse Rd.',
          locality: 'Queen Creek',
          postalCode: '85142',
        },
        {
          name: 'Lost Dutchman State Park programs (outside Blossom Rock)',
          when: 'The official park events page, read December 7, 2026, lists a recurring Star Party (monthly, October through March, times vary, registration required), Innovative Insects hikes on Saturday, December 12 and December 26 at 9:00 a.m., and a First Day Hike on January 1, 2027, 9:00 to 10:00 a.m., registration required, among other programs.',
          where: 'Lost Dutchman State Park, outside Blossom Rock.',
          cost: 'Confirm any program fee, plus the park entrance fee, on the park events page.',
          detail: 'Confirm the exact time and meeting point on the park events page before going.',
          url: 'https://azstateparks.com/lost-dutchman/events',
        },
        {
          name: '2027 St. Jude Dream Home Giveaway at Blossom Rock',
          when: "St. Jude's official Phoenix Dream Home page says tickets become available in February 2027 for $100, with the giveaway in April 2027.",
          where: 'The official page says the home will be built in Portfolio at Blossom Rock in Apache Junction.',
          cost: '$100 tickets, per the official St. Jude page, available in February 2027.',
          detail:
            'A December 2026 Blossom Rock blog gives more specific dates (tickets on sale February 24, weekend tours April 3 to 25, winner announced April 28) and a home description. Those details are not treated as final until they appear on the official St. Jude page.',
          url: 'https://www.stjude.org/give/dream-home/phoenix.html',
        },
      ],
    },
  ],
  faqs: [
    { question: 'What is the average home price in Blossom Rock?', answer: priceAnswer },
    {
      question: 'How much are Blossom Rock HOA fees?',
      answer: `The three master associations charge a combined $143 per month in 2026 and $157 per month from January 1, 2027, per the official fee schedules. Some neighborhoods also pay a special service area assessment (Auto Courts, Green Courts, or Wide Shallow). One parcel, The Beak in Phase 8, has an additional bulk internet assessment in 2027. The developer's FAQ figure of $130 per month is outdated. HOA dues reported in ARMLS single-family listings, December 7, 2025 to December 7, 2026 (${hoaListings.count} listings), showed a median of ${moneyCents(hoaListings.median)} per month and a range of ${moneyCents(hoaListings.min)} to ${moneyCents(hoaListings.max)} per month, with a single fee and no sub-association reported. Buyers should confirm current dues and any additional assessments with the association.`,
    },
    {
      question: 'Is new construction available in Blossom Rock?',
      answer:
        'Yes. As of December 7, 2026, the official community site lists nine builders, and several of them are actively selling, including Lennar, Brookfield Residential, Meritage Homes, Pulte Homes, Richmond American, Shea Homes, Tri Pointe Homes, and Risewell Homes. DRB Homes is still marked coming soon. Check each builder\'s page for current homes and prices.',
    },
    {
      question: 'Is Painted Sky Park open to the public?',
      answer:
        'Yes. The official park page and the 2024 amenities brochure describe Painted Sky Park as a public, 16-acre community park. The Dutch Clubhouse and Pool Pavilion next to the lake are for residents and accompanied guests only.',
    },
    {
      question: 'Which school district is Blossom Rock in?',
      answer:
        'The developer states that Blossom Rock is in the Apache Junction School District (Apache Junction Unified School District). Confirm the assigned schools for a specific address with AJUSD, using the district\'s boundary and enrollment pages. A separate public charter, Great Hearts Blossom Rock, is planned to open in the community in fall 2027 and is not an automatic assignment.',
    },
    {
      question: 'Does Blossom Rock have an HOA, and who manages it?',
      answer:
        'Yes. Three entities, the Community Alliance, the Residential Association, and the Community Assembly, govern the community, with day-to-day management by Cohere Life.',
    },
    {
      question: 'Are there extra taxes besides the HOA?',
      answer:
        'Yes. Blossom Rock is in Superstition Vistas Community Facilities District No. 2. The city\'s official page lists an operations-and-maintenance rate of $0.30 per $100 of net assessed value and a target general obligation debt rate of $5.00 per $100 of net assessed limited property value, plus a possible special assessment that appears as "PLOT" on the Pinal County tax bill. Confirm the amount for a specific lot with the city and the county.',
    },
    {
      question: 'Where can I find events in Blossom Rock?',
      answer:
        'Public events at Painted Sky Park are sometimes listed on the City of Apache Junction calendar, including Photos with Santa Paws on December 19, 2026, and Cops and Bobbers on December 22, 2026. The association also runs resident programs that are not listed here as public events. Nearby options include city and library events in Apache Junction and seasonal events in Queen Creek.',
    },
    {
      question: 'Is Blossom Rock age-restricted?',
      answer:
        'No official source reviewed for this page describes Blossom Rock as an age-restricted community. The community legal footer notes that certain properties in certain jurisdictions have age restrictions, which is standard builder language, not a statement that this community is 55+.',
    },
  ],
  sources: [
    { label: 'Blossom Rock', url: 'https://www.blossomrock.com/' },
    { label: 'Blossom Rock FAQs', url: 'https://www.blossomrock.com/life-at-blossom-rock/faqs/' },
    { label: 'Visit Us', url: 'https://www.blossomrock.com/visit-us/' },
    { label: 'Builders and models', url: 'https://www.blossomrock.com/builders-models/' },
    { label: 'Superstition Vistas (Brookfield)', url: 'https://superstition-vistas.brookfieldresidential.com/' },
    { label: 'Brookfield Residential at Blossom Rock', url: 'https://www.blossomrock.com/builders-models/brookfield-residential/' },
    { label: 'Assessments', url: 'https://blossomrockresidents.com/assessments/' },
    {
      label: '2026 Assessment and Fee Schedule',
      url: 'https://blossomrockresidents.com/wp-content/uploads/2025/12/Blossom-Rock_Assessment-and-Fee-Schedule-2026.pdf',
    },
    { label: 'Community governance', url: 'https://blossomrockresidents.com/community-governance/' },
    {
      label: '2027 governance package',
      url: 'https://blossomrockresidents.com/wp-content/uploads/2026/12/2027-Blossom-Rock-Governance-Package-Master.pdf',
    },
    { label: 'DRB Homes', url: 'https://www.blossomrock.com/builders-models/drb-homes/' },
    {
      label: 'Blossom Rock Celebrates Two Years, March 2026',
      url: 'https://www.blossomrock.com/life-at-blossom-rock/blog/posts-by-date/2026/march/blossom-rock-celebrates-two-years/',
    },
    {
      label: '365 Days of Growth, January 2026',
      url: 'https://www.blossomrock.com/life-at-blossom-rock/blog/posts-by-date/2026/january/365-days-of-growth-gathering-and-connection-at-blossom-rock/',
    },
    {
      label: 'Great Hearts breaks ground, June 2026',
      url: 'https://www.blossomrock.com/life-at-blossom-rock/blog/posts-by-date/2026/june/great-hearts-breaks-ground-at-blossom-rock/',
    },
    { label: 'About Blossom Rock', url: 'https://www.blossomrock.com/life-at-blossom-rock/about-blossom-rock/' },
    { label: 'Tour our models', url: 'https://www.blossomrock.com/visit-us/tour-our-models/' },
    { label: 'Parks', url: 'https://www.blossomrock.com/life-at-blossom-rock/parks/' },
    { label: 'Eastmark', url: 'https://www.eastmark.com/' },
    { label: 'Painted Sky Park', url: 'https://www.blossomrock.com/life-at-blossom-rock/painted-sky-park/' },
    {
      label: '2024 amenities brochure',
      url: 'https://www.blossomrock.com/media/bksfyjt5/blossom-rock-amenities-brochure-2024-web.pdf',
    },
    { label: 'The Dutch Clubhouse', url: 'https://www.blossomrock.com/life-at-blossom-rock/the-dutch-clubhouse/' },
    { label: 'Lennar at Blossom Rock', url: 'https://www.lennar.com/new-homes/arizona/phoenix/apache-junction/blossom-rock' },
    { label: 'Tri Pointe Homes', url: 'https://www.tripointehomes.com/az/phoenix-metro/blossom-rock' },
    { label: 'Great Hearts Blossom Rock', url: 'https://blossomrock.greatheartsamerica.org/' },
    {
      label: 'Richmond American Fusion',
      url: 'https://www.richmondamerican.com/arizona/phoenix-new-homes/apache-junction/fusion-at-blossom-rock/',
    },
    {
      label: 'Richmond American Portfolio',
      url: 'https://www.richmondamerican.com/arizona/phoenix-new-homes/apache-junction/portfolio-at-blossom-rock/',
    },
    {
      label: 'Richmond American Sanctuary',
      url: 'https://www.richmondamerican.com/arizona/phoenix-new-homes/apache-junction/sanctuary-at-blossom-rock/',
    },
    {
      label: 'Resident access agreement, revised May 7, 2025',
      url: 'https://blossomrockresidents.com/wp-content/uploads/2023/07/resident-agreement.pdf',
    },
    { label: 'Apache Junction Unified School District', url: 'https://www.ajusd.org/' },
    { label: 'AJUSD school directory', url: 'https://www.ajusd.org/school-directory' },
    { label: 'Blossom Rock schools', url: 'https://www.blossomrock.com/life-at-blossom-rock/schools/' },
    { label: 'American Leadership Academy, Radiance', url: 'https://www.alaschools.org/az/radiance' },
    { label: 'Great Hearts enrollment', url: 'https://enrollaz.greatheartsamerica.org/blossom_rock' },
    {
      label: 'Great Hearts open enrollment',
      url: 'https://arizona.greatheartsamerica.org/great-hearts-open-enrollment-for-new-families-is-coming/',
    },
    { label: "What's Nearby", url: 'https://www.blossomrock.com/visit-us/whats-nearby/' },
    {
      label: 'Banner Goldfield Medical Center',
      url: 'https://www.bannerhealth.com/locations/apache-junction/banner-goldfield-medical-center',
    },
    { label: 'Lost Dutchman State Park', url: 'https://azstateparks.com/lost-dutchman' },
    { label: 'Lost Dutchman events', url: 'https://azstateparks.com/lost-dutchman/events' },
    { label: 'Goldfield Ghost Town', url: 'https://goldfieldghosttown.com/' },
    { label: 'Queen Creek Olive Mill', url: 'https://www.queencreekolivemill.com/' },
    { label: 'Christmas at Schnepf Farms', url: 'https://www.schnepfchristmas.com/' },
    { label: 'City calendar', url: 'https://www.apachejunctionaz.gov/Calendar.aspx' },
    { label: 'Cops and Bobbers', url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2647' },
    { label: 'Photos with Santa Paws', url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2646' },
    { label: 'Photos with Santa', url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2645' },
    { label: 'City of Apache Junction, SVCFD #2', url: 'https://apachejunctionaz.gov/1042/SVCFD-2-Blossom-Rock' },
    { label: 'Meritage Homes', url: 'https://www.meritagehomes.com/state/az/phoenix/blossom-rock-reserve-series' },
    { label: 'Pulte Homes', url: 'https://www.pulte.com/homes/arizona/phoenix/apache-junction/blossom-rock-211220' },
    {
      label: 'Shea Homes, Emblem at Blossom Rock',
      url: 'https://www.sheahomes.com/new-homes/arizona/phoenix-area/apache-junction/emblem-at-blossom-rock',
    },
    { label: 'Risewell Homes', url: 'https://www.blossomrock.com/builders-models/risewell-homes/' },
    { label: 'St. Jude Dream Home, Phoenix', url: 'https://www.stjude.org/give/dream-home/phoenix.html' },
    {
      label: 'St. Jude Dream Home blog, December 2026',
      url: 'https://www.blossomrock.com/life-at-blossom-rock/blog/posts-by-date/2026/december/building-hope-at-blossom-rock-the-2027-st-jude-dream-home-giveaway/',
    },
  ],
  related: [
    { href: '/communities/', label: 'All communities' },
    { href: '/communities/apache-junction/', label: 'Apache Junction' },
    { href: '/communities/eastmark/', label: 'Eastmark' },
    { href: '/communities/cadence-at-gateway/', label: 'Cadence at Gateway' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/assumable-mortgages/', label: 'Assumable mortgages' },
  ],
};
