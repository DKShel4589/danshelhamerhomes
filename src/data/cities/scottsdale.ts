import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const about = 'https://www.scottsdaleaz.gov/about';
const history = 'https://www.scottsdaleaz.gov/about/scottsdale-history';
const timeline = 'https://www.scottsdaleaz.gov/celebrate-75/75-years-of-scottsdale-history';

export const scottsdale: CityHub = {
  slug: 'scottsdale',
  name: 'Scottsdale',
  title: 'Scottsdale, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Scottsdale, Arizona: incorporation in 1951, the July 1, 2025 population estimate, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Scottsdale is a city in Maricopa County. I work with buyers, sellers, and investors here, from older neighborhoods to the edges of the city.',
    'The city site and the Census Bureau do not print the exact same population or land area. I am showing both instead of blending them.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '243,006 in the Census Bureau July 1, 2025 estimate. The city about page lists 243,050.',
      figure: '243,006',
      support: 'July 1, 2025 Census estimate. The city page lists 243,050.',
      sources: [
        { label: populationLabel, url: censusPopulation },
        { label: 'City of Scottsdale, About', url: about },
      ],
    },
    {
      label: 'Land area',
      value: '184.003 square miles in the Census Bureau 2025 Gazetteer. The city about page says 184.5 square miles.',
      figure: '184.003',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [
        { label: gazetteerLabel, url: censusGazetteer },
        { label: 'City of Scottsdale, About', url: about },
      ],
    },
    {
      label: 'Incorporated',
      value: 'June 25, 1951, as a town. Voters approved a city charter in 1961.',
      figure: '1951',
      support: 'Town on June 25, 1951. City charter in 1961.',
      sources: [
        { label: 'City of Scottsdale, History', url: history },
        { label: 'City of Scottsdale, 75 years timeline', url: timeline },
      ],
    },
    {
      label: 'County',
      value: 'Maricopa County',
      figure: 'Maricopa',
      support: 'Listed on the city about page.',
      sources: [{ label: 'City of Scottsdale, About', url: about }],
    },
  ],
  topics: [
    {
      title: 'A long city, not one neighborhood',
      paragraphs: [
        'The city about page says Scottsdale is in Maricopa County, incorporated in 1951, and lists a size of 184.5 square miles. The Census 2025 Gazetteer lists 184.003 square miles of land. Either way, the city runs a long way north from the older core.',
        'The history page says that on June 25, 1951, the town incorporated with a population of about 2,000 on less than a square mile, in what is now the heart of Old Town. That original footprint is not the city you drive today.',
      ],
      confirm: 'Ask which part of Scottsdale the house is in, and confirm the address is inside the city.',
      sources: [
        { label: 'City of Scottsdale, About', url: about },
        { label: 'City of Scottsdale, History', url: history },
        { label: gazetteerLabel, url: censusGazetteer },
      ],
    },
    {
      title: 'Schools and HOAs',
      paragraphs: [
        'I do not publish school ratings, and I do not assign a school from the word Scottsdale. District lines and city limits are different maps.',
        'Scottsdale is not one homeowners association. Resort communities, condos, and neighborhoods with no association can sit in the same city. Dues belong to the community documents, not to a citywide number I could print here.',
      ],
      confirm: 'Look up the address with the school district, and read the resale package if an association exists.',
      sources: [{ label: 'City of Scottsdale, About', url: about }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'A listing means I represent you. In Scottsdale the useful comparison is the specific block, not a city slogan. Old Town and a house miles north are not the same sale.',
        'If I buy the house directly, I am the principal buyer, not your agent. We can compare that with a listing before you choose.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I will not publish a Scottsdale rent or a price per square foot for the whole city. Short term rental rules, association limits, and zoning are address specific.',
        'Bring the address. I will tell you what still has to be read in the city code and the association documents.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Paradise Valley', href: '/communities/paradise-valley/', hook: 'The town next to Scottsdale and Phoenix.' },
        { name: 'Phoenix', href: '/communities/phoenix/', hook: 'The city Scottsdale borders.' },
        { name: 'Tempe', href: '/communities/tempe/', hook: 'South of Scottsdale, along the Salt River.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The city history page says Scottsdale incorporated as a town on June 25, 1951, with about 2,000 people on less than a square mile, and that it adopted "The West\'s Most Western Town" as its motto. The 75 year timeline says voters approved a city charter in 1961.',
      'The Census Bureau\'s July 1, 2025 estimate is 243,006. The city about page, marked last updated August 5, 2026, lists 243,050 people and 184.5 square miles.',
    ],
    sources: [
      { label: 'City of Scottsdale, History', url: history },
      { label: 'City of Scottsdale, 75 years timeline', url: timeline },
      { label: 'City of Scottsdale, About', url: about },
      { label: populationLabel, url: censusPopulation },
    ],
  },
  areas: [
    {
      name: 'Old Town',
      text: 'The city history page places the 1951 town, less than a square mile, in what is now the heart of Old Town. That is the historic core, not the whole city.',
      sources: [{ label: 'City of Scottsdale, History', url: history }],
    },
    {
      name: 'The rest of the city',
      text: 'The Census 2025 Gazetteer lists 184.003 square miles of land. The city about page says 184.5 square miles and describes the city as stretching a long north to south distance. Treat any one neighborhood as a neighborhood.',
      sources: [
        { label: gazetteerLabel, url: censusGazetteer },
        { label: 'City of Scottsdale, About', url: about },
      ],
    },
  ],
  faqs: [
    {
      question: 'When was Scottsdale incorporated?',
      answer:
        'June 25, 1951, as a town. The city timeline says voters approved a city charter in 1961.',
    },
    {
      question: 'What population should I use?',
      answer:
        'The Census Bureau July 1, 2025 estimate is 243,006. The city about page lists 243,050. I am not averaging them.',
    },
    {
      question: 'Is Scottsdale in Maricopa County?',
      answer: 'Yes. The city about page lists the county as Maricopa.',
    },
    {
      question: 'Is Scottsdale one HOA?',
      answer: 'No. Read the documents for the specific community. Many houses have no association at all.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'City of Scottsdale, About', url: about },
    { label: 'City of Scottsdale, History', url: history },
    { label: 'City of Scottsdale, 75 years timeline', url: timeline },
  ],
  otherCities: otherCityLinks('scottsdale'),
  place: {
    foundingDate: '1951-06-25',
    containedIn: ['Maricopa County'],
  },
};
