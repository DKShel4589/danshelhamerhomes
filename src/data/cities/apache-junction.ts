import type { CityHub } from './types';

const censusQuickFacts = 'https://www.census.gov/quickfacts/apachejunctioncityarizona';
const censusLand2020 = 'https://www.census.gov/quickfacts/apachejunctioncityarizona';
const gazetteer2025 =
  'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_gaz_place_04.txt';
const cityGovernment = 'https://www.apachejunctionaz.gov/8/Government';
const cityFaq = 'https://www.apachejunctionaz.gov/m/FAQ';
const cityComplexMap = 'https://www.apachejunctionaz.gov/DocumentCenter/View/518/City-Hall-Location';
const cityBoundary =
  'https://gis.apachejunctionaz.gov/server/rest/services/Jurisdictional_Boundaries/MapServer/5';
const planning = 'https://www.apachejunctionaz.gov/337/Planning-Zoning-Commission';
const sewerStory = 'https://ajsewer.org/our-story/';
const utilityMap = 'https://www.apachejunctionaz.gov/DocumentCenter/View/20452/Utilities_ServiceArea';
const hopa = 'https://www.hud.gov/sites/documents/fheo_booklet_eng.pdf';
const lostDutchman = 'https://azstateparks.com/lost-dutchman';
const lostDutchmanHistory = 'https://azstateparks.com/lost-dutchman/explore/park-history';
const econBrochure =
  'https://www.apachejunctionaz.gov/DocumentCenter/View/29374/AJ_EconomicDevelopment_Brochure_Web';
const acfr =
  'https://www.apachejunctionaz.gov/DocumentCenter/View/32591/25_City-of-Apache-Junction-FINAL-ACFR';
const auctionMpc = 'https://www.apachejunctionaz.gov/DocumentCenter/View/25050/1-Auction-Property-MPC-Plan';
const svcfd1 = 'https://www.apachejunctionaz.gov/1041/SVCFD-1-Radiance';
const svcfd2 = 'https://www.apachejunctionaz.gov/1042/SVCFD-2-Blossom-Rock';

export const apacheJunction: CityHub = {
  slug: 'apache-junction',
  name: 'Apache Junction',
  title: 'Apache Junction, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Apache Junction, Arizona: city and county lines, Superstition Vistas, Blossom Rock and Radiance, from Dan Shelhamer in Eastmark.',
  intro: [
    'Apache Junction is the city at the east end of the Valley, under the Superstition Mountains. I work with buyers and sellers here.',
    'I live in Eastmark in Mesa, a short drive from Blossom Rock.',
    'The useful question on many of these homes is not the ZIP code. It is whether the house is inside the city, in a county pocket, or in one of the new communities at Superstition Vistas. This page is the short version. The community guides go into one place at a time.',
  ],
  updatedLabel: 'December 10, 2026',
  stats: [
    {
      label: 'Population',
      value: '45,672',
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
        '45.461 square miles in the Census Bureau 2025 Gazetteer. QuickFacts still lists 35.07 square miles for 2020.',
      sources: [
        { label: 'U.S. Census Bureau 2025 Gazetteer, Apache Junction city', url: gazetteer2025 },
        { label: 'U.S. Census Bureau QuickFacts, land area in 2020', url: censusLand2020 },
      ],
    },
    {
      label: 'Incorporated',
      value: 'November 24, 1978',
      sources: [{ label: 'City of Apache Junction, Government', url: cityGovernment }],
    },
    {
      label: 'Counties',
      value: 'Pinal County and Maricopa County. The city limits cross the county line.',
      sources: [
        { label: 'City of Apache Junction FAQ (voter registration for both counties)', url: cityFaq },
        { label: 'City complex map, labeled with both counties', url: cityComplexMap },
      ],
    },
  ],
  topics: [
    {
      title: 'City limits, county pockets, and a Pinal County island',
      paragraphs: [
        'Apache Junction is an incorporated city, and its limits are not the same thing as an Apache Junction mailing address. The city FAQ points residents to Pinal County or Maricopa County for voter registration, depending on which county the address is in. The city complex map labels city land, unincorporated Pinal County, unincorporated Maricopa County, and the county line. The city GIS boundary layer also labels a Pinal County island inside the municipal boundary.',
        'Which government you deal with changes the services. Police, street, and permit questions inside the city go to Apache Junction. Parcels outside the city go to the county. Zoning follows the same split.',
      ],
      confirm:
        'Ask the city and the county whether a specific address is inside the city, and which county it is in, before you rely on a ZIP code or a listing remark.',
      sources: [
        { label: 'City FAQ', url: cityFaq },
        { label: 'City complex map', url: cityComplexMap },
        { label: 'City GIS municipal boundary', url: cityBoundary },
        { label: 'Planning and Zoning Commission', url: planning },
      ],
    },
    {
      title: 'HOA, no HOA, and stacked associations',
      paragraphs: [
        'Apache Junction is not one homeowners association. Some areas have no HOA. The new master-planned communities do. Blossom Rock, for example, has three master associations plus extra assessments in some neighborhoods. A home can also sit in a city community facilities district that shows up on the tax bill separately from the HOA.',
      ],
      confirm:
        'Read the resale documents for the specific home. Confirm the master association, any sub-association or special service area, the current dues, and whether a community facilities district tax applies.',
      sources: [
        { label: 'Blossom Rock guide on this site', url: '/communities/blossom-rock/' },
        { label: 'City page for SVCFD No. 1 (Radiance)', url: svcfd1 },
        { label: 'City page for SVCFD No. 2 (Blossom Rock)', url: svcfd2 },
      ],
    },
    {
      title: 'Age-restricted and RV communities',
      paragraphs: [
        'Apache Junction is not a 55+ city. If a listing or a park advertises an age rule, that rule belongs to the community, not to the city.',
        'Federal law, the Housing for Older Persons Act, lets a community qualify as housing for older persons when at least 80 percent of occupied units have one resident who is 55 or older, and the community publishes and follows its own age-verification rules. A listing that says 55+ is a prompt to read that policy. It is not a city ordinance.',
      ],
      confirm:
        'Get the community rules in writing. Check the minimum age, what happens with a younger spouse or heir, guest limits, and whether the park allows manufactured homes, park models, or site-built houses.',
      sources: [{ label: 'HUD, Fair Housing: Equal Opportunity for All (Housing for Older Persons)', url: hopa }],
    },
    {
      title: 'Lot size, zoning, and animals',
      paragraphs: [
        'Horse property and larger lots are a zoning question, not a citywide rule I can state as a number. Inside the city, zoning and permits start with Apache Junction Planning and Zoning. Outside the city, the county is the authority. A lot that looks rural on a drive can still have a use restriction.',
      ],
      confirm:
        'Confirm the zoning, the animal rules, and which government issues the permit for that parcel. Do not rely on a listing phrase such as horse property.',
      sources: [{ label: 'City Planning and Zoning Commission', url: planning }],
    },
    {
      title: 'Sewer or septic',
      paragraphs: [
        'When Apache Junction incorporated in 1978, septic tanks were the usual wastewater system, according to the Apache Junction Sewer District. The district was formed in 1992 to build and run a regional sewer system. Its service area has grown since then, and the city utility map also shows other sewer providers. A house in or near Apache Junction can be on the district sewer, on septic, or on another provider.',
      ],
      confirm:
        'Ask for the sewer or septic status of the specific address. The city FAQ points septic-tank questions to Pinal County. New construction in Superstition Vistas is a different case from an older house on a septic system.',
      sources: [
        { label: 'Apache Junction Sewer District, Our Story', url: sewerStory },
        { label: 'City utility service area map', url: utilityMap },
        { label: 'City FAQ, septic tanks', url: cityFaq },
      ],
    },
    {
      title: 'Superstition Mountains and Lost Dutchman State Park',
      paragraphs: [
        'Lost Dutchman State Park is on State Route 88, the Apache Trail, north of Apache Junction, at the base of the Superstition Mountains. Arizona State Parks says the park was dedicated on December 5, 1977. Trails from the park lead into the Superstition Wilderness and Tonto National Forest. The park is public. It is not an amenity of any one community.',
      ],
      confirm: 'Check hours, fees, and trail status on the park site before you go. They change.',
      sources: [
        { label: 'Lost Dutchman State Park', url: lostDutchman },
        { label: 'Park history', url: lostDutchmanHistory },
      ],
    },
    {
      title: 'State Trust land and Superstition Vistas',
      paragraphs: [
        'Superstition Vistas is the name used for a large area of Arizona State Trust land in north-central Pinal County. The city economic brochure describes it as about 275 square miles. On November 4, 2020, the State Land Department auctioned about 2,783 acres. D.R. Horton was the winning bidder. Brookfield Residential and D.R. Horton are building the first two communities on that parcel: Blossom Rock and Radiance at Superstition Vistas. About 5,307 more acres were retained by the State Land Department for a later sale.',
        'The city annexed former state trust land in October 2021. The economic brochure says 8,000 acres on October 21, 2021. The city FY2025 financial report says 6,687 acres in October 2021. Those are both city documents, and they do not match, so I am not treating either acreage as the only figure.',
      ],
      confirm:
        'Confirm which community a home is in, which HOA it belongs to, and which community facilities district is on the tax bill. Listing names around Blossom Rock and Radiance overlap.',
      sources: [
        { label: 'City economic development brochure', url: econBrochure },
        { label: 'Auction property master plan, August 30, 2021', url: auctionMpc },
        { label: 'City FY2025 annual financial report', url: acfr },
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Southeast Apache Junction / Superstition Vistas',
      guides: [
        {
          name: 'Blossom Rock',
          href: '/communities/blossom-rock/',
          hook: 'Brookfield Residential community on the Superstition Vistas parcel, with new homes still for sale.',
        },
        {
          name: 'Radiance at Superstition Vistas',
          href: '/communities/radiance-at-superstition-vistas/',
          hook: 'D.R. Horton community next to Blossom Rock. Confirm the community and the HOA on each home.',
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The city economic brochure traces Apache Junction to the Apache Trail, a stagecoach route to Roosevelt Dam, and to the junction of that road with old US 60, where travelers stopped. The city government page says Apache Junction was incorporated on November 24, 1978, as a council-manager city.',
      'Lost Dutchman State Park, north of town, was dedicated on December 5, 1977. The Superstition Mountains are the backdrop, not a neighborhood.',
      'The current growth on the south side is Superstition Vistas. The 2020 state-land auction, the 2021 annexation, and the two community facilities districts (No. 1 for Radiance and No. 2 for Blossom Rock) are the public record for that area. More state trust land is still held for a later sale.',
    ],
    sources: [
      { label: 'City economic development brochure', url: econBrochure },
      { label: 'City government page', url: cityGovernment },
      { label: 'Lost Dutchman park history', url: lostDutchmanHistory },
      { label: 'Auction property master plan', url: auctionMpc },
      { label: 'SVCFD No. 1', url: svcfd1 },
      { label: 'SVCFD No. 2', url: svcfd2 },
    ],
  },
  areas: [
    {
      name: 'Apache Trail and the original junction',
      text: 'The older part of town grew up where the Apache Trail met old US 60. That is the city brochure account of how the place got its name. It is not a mapped neighborhood with a boundary I am drawing here.',
      sources: [{ label: 'City economic development brochure', url: econBrochure }],
    },
    {
      name: 'North, toward Lost Dutchman',
      text: 'Lost Dutchman State Park is north of Apache Junction on State Route 88. The park sits between private land to the south and Tonto National Forest to the north and east.',
      sources: [{ label: 'Lost Dutchman park history', url: lostDutchmanHistory }],
    },
    {
      name: 'Superstition Vistas',
      text: 'The first two communities, Blossom Rock and Radiance, are on the roughly 2,783-acre auction parcel in Apache Junction, close to the eastern Mesa border. The master plan places that parcel south of Elliot Road, west of Meridian Road, east of Idaho Road, and north of Ray Road. Those roads describe the parcel, not every house in the city.',
      sources: [{ label: 'Auction property master plan', url: auctionMpc }],
    },
    {
      name: 'County land next to the city',
      text: 'City maps show unincorporated Pinal County, unincorporated Maricopa County, Gold Canyon as unincorporated Pinal County, and a Pinal County island. I am not drawing those lines. The map is the source.',
      sources: [{ label: 'City complex map', url: cityComplexMap }],
    },
    {
      name: 'State trust land still held for later sale',
      text: 'About 5,307 acres next to the auction parcel were retained by the Arizona State Land Department for a future disposition. That land is planned, not built out.',
      sources: [{ label: 'Auction property master plan', url: auctionMpc }],
    },
  ],
  faqs: [
    {
      question: 'Is Apache Junction in Pinal County or Maricopa County?',
      answer:
        'Both. The city limits cross the county line. The city FAQ sends voter registration to Pinal County or Maricopa County depending on the address, and the city complex map labels both counties. Confirm the county for a specific house.',
    },
    {
      question: 'Does an Apache Junction address mean the home is in the city?',
      answer:
        'No. A mailing address or ZIP code can sit in the city, in unincorporated Pinal County, or in unincorporated Maricopa County. The city maps also show a Pinal County island. Ask the city which jurisdiction applies before you assume who handles police, permits, or zoning.',
    },
    {
      question: 'When was Apache Junction incorporated?',
      answer:
        'November 24, 1978. That date is on the City of Apache Junction government page, which also describes a council-manager form of government.',
    },
    {
      question: 'What is Superstition Vistas?',
      answer:
        'It is the name used for a large area of Arizona State Trust land in north-central Pinal County. The city brochure describes about 275 square miles. The first piece auctioned, about 2,783 acres on November 4, 2020, is where Blossom Rock and Radiance at Superstition Vistas are being built. More land is still held by the State Land Department.',
    },
    {
      question: 'Are Apache Junction homes on sewer or septic?',
      answer:
        'It depends on the address. The Apache Junction Sewer District says septic tanks were the usual system when the city incorporated, and that the district has provided regional sewer service since the 1990s inside its own boundaries. Other providers also appear on the city utility map. Confirm sewer or septic for the specific house.',
    },
    {
      question: 'Is Apache Junction a 55+ city?',
      answer:
        'No. The city is not age-restricted. Some communities advertise 55+ or other age rules. Those rules come from the community. Under the federal Housing for Older Persons Act, a 55+ community generally has to keep at least 80 percent of occupied units with one resident who is 55 or older, and it has to follow its own verification policy. Read that policy before you buy.',
    },
    {
      question: 'Where do Blossom Rock and Radiance sit?',
      answer:
        'They are the first two master-planned communities on the Superstition Vistas auction parcel in Apache Junction, near the eastern Mesa border. Blossom Rock is the Brookfield Residential community. Radiance at Superstition Vistas is the D.R. Horton community next to it. Listing names overlap, so confirm which community and which HOA a home is in.',
    },
  ],
  otherCities: [
    { name: 'Mesa', href: '/communities/mesa/' },
    { name: 'Gilbert', href: '/communities/gilbert/' },
    { name: 'Chandler', href: '/communities/chandler/' },
    { name: 'Queen Creek', href: '/communities/queen-creek/' },
    { name: 'Scottsdale', href: '/communities/scottsdale/' },
    { name: 'San Tan Valley', href: '/communities/san-tan-valley/' },
    { name: 'Surprise', href: '/communities/surprise/' },
    { name: 'Goodyear', href: '/communities/goodyear/' },
  ],
  place: {
    foundingDate: '1978-11-24',
    containedIn: ['Pinal County', 'Maricopa County'],
  },
};
