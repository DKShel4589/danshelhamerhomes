import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const history = 'https://www.goodyearaz.gov/our-city/history-of-goodyear';
const acfr = 'https://www.goodyearaz.gov/home/showpublisheddocument/29498/638060296462670000';

export const goodyear: CityHub = {
  slug: 'goodyear',
  name: 'Goodyear',
  title: 'Goodyear, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Goodyear, Arizona: incorporation in 1946, the July 1, 2025 population estimate, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Goodyear is a city in the western part of Maricopa County. I work with buyers, sellers, and investors here.',
    'The city history page ties the name to cotton grown for Goodyear tires. The city today is much larger than that original town.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '125,359',
      sources: [{ label: populationLabel, url: censusPopulation }],
    },
    {
      label: 'Land area',
      value: '191.305 square miles in the Census Bureau 2025 Gazetteer.',
      figure: '191.305',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'Incorporated',
      value: 'November 19, 1946, as a town. The city history page says it became a city in 1985.',
      figure: '1946',
      support: 'Town on November 19, 1946. City in 1985.',
      sources: [{ label: 'City of Goodyear, history', url: history }],
    },
    {
      label: 'County',
      value: 'Maricopa County. The city\'s 2022 financial report says Goodyear is in the western portion of the county, about 17 miles west of downtown Phoenix.',
      figure: 'Maricopa',
      support: 'Western Maricopa County.',
      sources: [{ label: 'City of Goodyear, annual comprehensive financial report for the year ended June 30, 2022', url: acfr }],
    },
  ],
  topics: [
    {
      title: 'A large city with a small start',
      paragraphs: [
        'The city history page says the Goodyear Post Office opened on November 22, 1944, and the town was incorporated on November 19, 1946. At incorporation it lists 151 homes, 250 apartments, and a short list of shops. The same page says the town became a city in 1985.',
        'The 2022 financial report says the city was incorporated in 1946, chartered in 1988, and encompassed approximately 191 square miles. The Census 2025 Gazetteer lists 191.305 square miles of land. The July 1, 2025 population estimate is 125,359.',
      ],
      confirm: 'Confirm the address is inside Goodyear. The city covers a lot of land, and a nearby address can be in another city.',
      sources: [
        { label: 'City of Goodyear, history', url: history },
        { label: 'City of Goodyear, annual comprehensive financial report for the year ended June 30, 2022', url: acfr },
        { label: gazetteerLabel, url: censusGazetteer },
        { label: populationLabel, url: censusPopulation },
      ],
    },
    {
      title: 'Schools and HOAs',
      paragraphs: [
        'I do not publish school ratings. Goodyear is not a school district. The address decides the school.',
        'Goodyear is not one homeowners association. Master planned neighborhoods have their own documents. I do not have a citywide dues figure, and I will not invent one.',
      ],
      confirm: 'Look up the school by address, and read the resale package if there is an association.',
      sources: [{ label: 'City of Goodyear, history', url: history }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the house, I represent you. Goodyear\'s size means a buyer from another part of the city is not automatically your comp.',
        'If I buy the house myself, I am the principal buyer, not your agent. Compare that path with a listing when convenience or speed is the point.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I will not publish a Goodyear rent or a price per foot for the whole city. A house in an older part of town and a house in a newer planned community are different deals.',
        'Read the zoning and the association rules for that parcel before you use a rent you found somewhere else.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Other Valley guides',
      guides: [
        { name: 'Surprise', href: '/communities/surprise/', hook: 'Another West Valley city, with its own guide.' },
        { name: 'Phoenix', href: '/communities/phoenix/', hook: 'East of Goodyear. The financial report measures distance from downtown Phoenix.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The city history page says Paul Litchfield of Goodyear Tire and Rubber bought land in 1917 for cotton used in airplane tires. Residents chose the name Goodyear in May 1944. The post office opened November 22, 1944, and the town incorporated November 19, 1946. The page says the town became a city in 1985.',
      'The 2022 financial report says the city was chartered in 1988. I am keeping 1985, from the history page, as the year it became a city, and 1988 as the charter year the financial report states.',
    ],
    sources: [
      { label: 'City of Goodyear, history', url: history },
      { label: 'City of Goodyear, annual comprehensive financial report for the year ended June 30, 2022', url: acfr },
    ],
  },
  areas: [
    {
      name: 'The original town',
      text: 'The history page places the 1946 town at 151 homes and 250 apartments, with a small business district near Western Avenue and Litchfield Road. That is the start of the city, not the city now.',
      sources: [{ label: 'City of Goodyear, history', url: history }],
    },
    {
      name: 'The city today',
      text: 'The Census 2025 Gazetteer lists 191.305 square miles of land. The 2022 financial report described about 191 square miles in western Maricopa County.',
      sources: [
        { label: gazetteerLabel, url: censusGazetteer },
        { label: 'City of Goodyear, annual comprehensive financial report for the year ended June 30, 2022', url: acfr },
      ],
    },
  ],
  faqs: [
    {
      question: 'When was Goodyear incorporated?',
      answer:
        'November 19, 1946, as a town. The city history page says it became a city in 1985. The 2022 financial report says it was chartered in 1988.',
    },
    {
      question: 'How many people live in Goodyear?',
      answer: 'The Census Bureau July 1, 2025 population estimate for Goodyear city is 125,359.',
    },
    {
      question: 'How big is Goodyear?',
      answer: 'The Census 2025 Gazetteer lists 191.305 square miles of land.',
    },
    {
      question: 'Do you publish Goodyear home prices here?',
      answer: 'No. Ask me about one address. I am not publishing a citywide price.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'City of Goodyear, history', url: history },
    { label: 'City of Goodyear, annual comprehensive financial report for the year ended June 30, 2022', url: acfr },
  ],
  otherCities: otherCityLinks('goodyear'),
  place: {
    foundingDate: '1946-11-19',
    containedIn: ['Maricopa County'],
  },
};
