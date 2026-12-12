import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const history = 'https://www.phoenix.gov/administration/departments/communications/history-facts/city-history.html';

export const phoenix: CityHub = {
  slug: 'phoenix',
  name: 'Phoenix',
  title: 'Phoenix, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Phoenix, Arizona: incorporation in 1881, the July 1, 2025 population estimate, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Phoenix is the city, and it is also the name people use for the whole metro. This page is about the city. I work with buyers, sellers, and investors inside it and in the East Valley cities around it.',
    'A Phoenix mailing address can still be worth checking. The city is large enough that one neighborhood does not describe the rest.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '1,665,481',
      sources: [{ label: populationLabel, url: censusPopulation }],
    },
    {
      label: 'Land area',
      value: '518.423 square miles in the Census Bureau 2025 Gazetteer.',
      figure: '518.423',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'Incorporated',
      value: 'February 25, 1881',
      figure: '1881',
      support: 'February 25, 1881',
      sources: [{ label: 'City of Phoenix, city history', url: history }],
    },
  ],
  topics: [
    {
      title: 'The city, not the metro',
      paragraphs: [
        'The city history page says Governor John C. Fremont signed the Phoenix Charter Bill on February 25, 1881, and that the first city election was May 3, 1881. The city seal described in that history reads incorporated February 25, 1881.',
        'The Census Bureau\'s July 1, 2025 estimate for Phoenix city is 1,665,481. The 2025 Gazetteer lists 518.423 square miles of land. Neighboring cities have their own governments. A Valley address is not automatically a City of Phoenix address.',
      ],
      confirm: 'Confirm the address is inside the City of Phoenix if you are relying on city services, city zoning, or city taxes.',
      sources: [
        { label: 'City of Phoenix, city history', url: history },
        { label: populationLabel, url: censusPopulation },
        { label: gazetteerLabel, url: censusGazetteer },
      ],
    },
    {
      title: 'Schools and HOAs',
      paragraphs: [
        'Phoenix is served by more than one public school district. I do not publish ratings, and I will not name a school from the city alone.',
        'Phoenix is not one homeowners association. Some neighborhoods have none. Some have a condo association with rental limits. The documents are the source.',
      ],
      confirm: 'Look up the address with the district that covers it, and read any resale package.',
      sources: [{ label: 'City of Phoenix, city history', url: history }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the house, I represent you. In a city this large, the comparable sales have to be near the house. A north Phoenix sale is not a south Phoenix price.',
        'If I buy it directly, I am acting as the principal buyer, not as your agent. That can fit a timeline or an as-is sale. It is not a promise that I will buy, or of a price.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I do not publish a Phoenix rent, a cap rate, or a "we buy houses" price list. Those phrases show up in ads. On a real purchase I still underwrite one address.',
        'Zoning for that parcel and any association rule come before a rent guess.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Paradise Valley', href: '/communities/paradise-valley/', hook: 'A separate town, not a Phoenix neighborhood.' },
        { name: 'Scottsdale', href: '/communities/scottsdale/', hook: 'A separate city on the east side.' },
        { name: 'Tempe', href: '/communities/tempe/', hook: 'A separate city to the southeast.' },
        { name: 'Mesa', href: '/communities/mesa/', hook: 'Eastmark, Las Sendas, and Cadence at Gateway.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The city history page says a colony formed in the late 1860s, that an election precinct was recognized on May 4, 1868, and that the Phoenix Charter Bill was signed on February 25, 1881. It says the first election in the incorporated city was May 3, 1881, with a population of approximately 2,500.',
      'I am not carrying that 1881 population forward as if it were a current fact. The current estimate I am willing to cite is the Census Bureau figure for July 1, 2025.',
    ],
    sources: [
      { label: 'City of Phoenix, city history', url: history },
      { label: populationLabel, url: censusPopulation },
    ],
  },
  areas: [
    {
      name: 'Inside the city limits',
      text: 'The Census 2025 Gazetteer lists 518.423 square miles of land for Phoenix city. That is the incorporated city, not every suburb people casually call Phoenix.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      name: 'Neighboring cities',
      text: 'Scottsdale, Tempe, and Paradise Valley are separate municipalities with their own pages here. Do not fold them into a Phoenix price or a Phoenix school.',
      sources: [
        { label: 'Scottsdale guide on this site', url: '/communities/scottsdale/' },
        { label: 'Tempe guide on this site', url: '/communities/tempe/' },
        { label: 'Paradise Valley guide on this site', url: '/communities/paradise-valley/' },
      ],
    },
  ],
  faqs: [
    {
      question: 'When was Phoenix incorporated?',
      answer:
        'February 25, 1881, the day the city history page says Governor Fremont signed the Phoenix Charter Bill.',
    },
    {
      question: 'How many people live in the City of Phoenix?',
      answer:
        'The Census Bureau July 1, 2025 population estimate for Phoenix city is 1,665,481. That is the city, not the whole metro.',
    },
    {
      question: 'Is every Valley address in Phoenix?',
      answer:
        'No. Mesa, Gilbert, Chandler, Tempe, Scottsdale, Paradise Valley, and the other cities on this site have their own limits.',
    },
    {
      question: 'Do you publish Phoenix home prices here?',
      answer: 'No. A city of this size does not have one price. Ask me about the address.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'City of Phoenix, city history', url: history },
  ],
  otherCities: otherCityLinks('phoenix'),
  place: {
    foundingDate: '1881-02-25',
    containedIn: ['Maricopa County'],
  },
};
