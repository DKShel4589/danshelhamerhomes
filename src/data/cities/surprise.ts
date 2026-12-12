import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const officialStatement = 'https://content.civicplus.com/api/assets/39414262-3a23-4df1-8f65-6703b523c427';
const historyWall = 'https://surpriseaz.gov/1421/Surprise-60th-Anniversary-History-Wall';

export const surprise: CityHub = {
  slug: 'surprise',
  name: 'Surprise',
  title: 'Surprise, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Surprise, Arizona: incorporation in 1960, the July 1, 2025 population estimate, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Surprise is a city in the northwest part of Maricopa County. I work with buyers, sellers, and investors here.',
    'The city\'s 2020 bond official statement is the source I am using for the founding and incorporation years. It says founded in 1938 and incorporated in 1960. I do not have a city page that gives the day of the month, so I am not adding one.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '175,304',
      sources: [{ label: populationLabel, url: censusPopulation }],
    },
    {
      label: 'Land area',
      value: '110.508 square miles in the Census Bureau 2025 Gazetteer. The city\'s 2020 bond statement said about 108 square miles.',
      figure: '110.508',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [
        { label: gazetteerLabel, url: censusGazetteer },
        { label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement },
      ],
    },
    {
      label: 'Incorporated',
      value: '1960. The city bond statement also says the city was founded in 1938.',
      figure: '1960',
      support: 'Incorporated in 1960. Founded in 1938.',
      sources: [{ label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement }],
    },
    {
      label: 'County',
      value: 'Maricopa County, in the northwestern part of the county. The bond statement says the city is about 20 miles northwest of Phoenix.',
      figure: 'Maricopa',
      support: 'Northwestern Maricopa County, about 20 miles northwest of Phoenix.',
      sources: [{ label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement }],
    },
  ],
  topics: [
    {
      title: 'A West Valley city',
      paragraphs: [
        'The city\'s 2020 official statement says Surprise is in the northwestern portion of Maricopa County, about 20 miles northwest of Phoenix, founded in 1938 and incorporated in 1960. The city also marked a 60th anniversary history wall in 2020, which fits that year.',
        'The Census Bureau\'s July 1, 2025 estimate is 175,304. The 2025 Gazetteer lists 110.508 square miles of land. The 2020 bond statement said the city comprised 108 square miles. I am using the Gazetteer figure for land area and noting the older city figure.',
      ],
      confirm: 'Confirm the address is inside Surprise. El Mirage, Sun City, and Peoria are nearby and they are not the same city.',
      sources: [
        { label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement },
        { label: 'City of Surprise, 60th anniversary history wall', url: historyWall },
        { label: populationLabel, url: censusPopulation },
        { label: gazetteerLabel, url: censusGazetteer },
      ],
    },
    {
      title: 'Schools and HOAs',
      paragraphs: [
        'I do not publish school ratings. Surprise is not a school district. Look up the address.',
        'Surprise is not one homeowners association. Active adult neighborhoods and neighborhoods without an age rule can both exist in the city. Read the documents for the house.',
      ],
      confirm: 'Confirm the district, and confirm whether the community has an age rule before you treat it as 55 plus.',
      sources: [{ label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the house, I represent you. Surprise covers a lot of ground, so the comps need to be in the same part of the city.',
        'If I buy the house directly, I am the principal buyer. That is a different role from listing it. We can compare both.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I will not publish a Surprise rent. An age restricted community and a family neighborhood do not rent the same way, and some associations limit leases.',
        'Start with the parcel, the association, and the city zoning. Then we can talk about the numbers you can document.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Other Valley guides',
      guides: [
        { name: 'Goodyear', href: '/communities/goodyear/', hook: 'Another West Valley city, with its own guide.' },
        { name: 'Phoenix', href: '/communities/phoenix/', hook: 'The city the bond statement measures distance from.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The 2020 official statement says the city was founded in 1938 and incorporated in 1960 under the Arizona Constitution. The city\'s 60th anniversary history wall in 2020 is the public marker of that incorporation year.',
      'I am not adding a day of the month. I have not put a city clerk record of the exact day on this page.',
    ],
    sources: [
      { label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement },
      { label: 'City of Surprise, 60th anniversary history wall', url: historyWall },
    ],
  },
  areas: [
    {
      name: 'The city',
      text: 'The Census 2025 Gazetteer lists 110.508 square miles of land. The city sits in northwestern Maricopa County. Nearby cities are separate governments.',
      sources: [
        { label: gazetteerLabel, url: censusGazetteer },
        { label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement },
      ],
    },
  ],
  faqs: [
    {
      question: 'When was Surprise incorporated?',
      answer:
        '1960. That year is in the city\'s 2020 bond official statement, and the city marked a 60th anniversary in 2020. I am not stating a day of the month.',
    },
    {
      question: 'How many people live in Surprise?',
      answer: 'The Census Bureau July 1, 2025 population estimate for Surprise city is 175,304.',
    },
    {
      question: 'Is Surprise in Maricopa County?',
      answer:
        'Yes. The city\'s 2020 bond statement says Surprise is in the northwestern portion of Maricopa County, about 20 miles northwest of Phoenix.',
    },
    {
      question: 'Do you publish Surprise home prices here?',
      answer: 'No. Ask me about one address.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'City of Surprise, 2020 general obligation bond official statement', url: officialStatement },
    { label: 'City of Surprise, 60th anniversary history wall', url: historyWall },
  ],
  otherCities: otherCityLinks('surprise'),
  place: {
    foundingDate: '1960',
    containedIn: ['Maricopa County'],
  },
};
