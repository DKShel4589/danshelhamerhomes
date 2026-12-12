import type { CityHub } from './types';
import { censusGazetteer, gazetteerLabel, otherCityLinks } from './links';

const boundary = 'https://www2.census.gov/geo/docs/reference/bndrychange/st04_az_gcn_2025.txt';
const countyNews = 'https://www.pinal.gov/m/newsflash?cat=37';
const countyTowns = 'https://www.pinal.gov/878/Cities-Towns-of-Pinal-County';
const minutes =
  'https://public.destinyhosted.com/pinaldocs/2025/BOS/20251015_118/697_2025_09.17_Regular_Minutes.pdf';

export const sanTanValley: CityHub = {
  slug: 'san-tan-valley',
  name: 'San Tan Valley',
  title: 'San Tan Valley, Arizona | Dan Shelhamer',
  description:
    'A plain guide to San Tan Valley, Arizona: the new town in Pinal County, the 2025 boundary change, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'San Tan Valley is a town in Pinal County, southeast of Queen Creek. It was a census designated place until 2025. I work with buyers, sellers, and investors here.',
    'I am not printing a population on this page. The July 1, 2025 city and town estimates file I used for the other cities does not list San Tan Valley, and I will not substitute an older figure.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Status',
      value: 'Town. The Census Bureau boundary file records the San Tan Valley CDP as deleted and San Tan Valley town as a new entity on September 24, 2025, in Pinal County.',
      figure: '2025',
      support: 'Town effective September 24, 2025, in the Census boundary file.',
      sources: [
        { label: 'U.S. Census Bureau, 2025 boundary change file for Arizona', url: boundary },
        { label: 'Pinal County, cities and towns', url: countyTowns },
      ],
    },
    {
      label: 'Land area',
      value:
        '75.793 square miles of land for the San Tan Valley CDP in the Census Bureau 2025 Gazetteer. That file still labels it a CDP. The town replaced the CDP later in 2025.',
      figure: '75.793',
      support: 'Square miles of land for the CDP in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'County services',
      value: 'Pinal County said it would keep providing services through June 30, 2026, after the incorporation vote.',
      figure: '2026',
      support: 'County services through June 30, 2026, per the county news post.',
      sources: [{ label: 'Pinal County news, San Tan Valley incorporation', url: countyNews }],
    },
  ],
  topics: [
    {
      title: 'A new town',
      paragraphs: [
        'The Pinal County Board of Supervisors minutes for September 17, 2025, record approval of Resolution No. 091725-STV, the order of incorporation and boundary acceptance for San Tan Valley. The county news post says the town was officially recognized that day and that the county would continue services through June 30, 2026.',
        'The Census Bureau\'s 2025 boundary change file lists a later effective date: the CDP deleted and the town created on September 24, 2025, in North Pinal CCD, Pinal County. Pinal County\'s cities and towns page now lists the Town of San Tan Valley. San Tan Valley is not an unincorporated place on that page.',
      ],
      confirm:
        'If a contract or a loan asks whether the house is in a city, use the town status and confirm the address against the incorporation map. Queen Creek and San Tan Valley mailing addresses get confused.',
      sources: [
        { label: 'Pinal County Board of Supervisors minutes, September 17, 2025', url: minutes },
        { label: 'Pinal County news, San Tan Valley incorporation', url: countyNews },
        { label: 'U.S. Census Bureau, 2025 boundary change file for Arizona', url: boundary },
        { label: 'Pinal County, cities and towns', url: countyTowns },
      ],
    },
    {
      title: 'Schools, parks, and HOAs',
      paragraphs: [
        'I do not publish school ratings. A San Tan Valley address is not a school assignment. Confirm the district for that street.',
        'Neighborhood parks here were often built with the subdivision. Ask who maintains the park or the street in front of the house, the association or a government.',
      ],
      confirm: 'Read the association documents, and ask who maintains the park or the street in front of the house.',
      sources: [{ label: 'Pinal County news, San Tan Valley incorporation', url: countyNews }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the house, I represent you. Buyers will ask whether the house is in the new town, in Queen Creek, or in unincorporated county. Those are different answers, and the mailing address will not settle it.',
        'A direct sale to me means I am the principal buyer, not your agent. Compare that with a listing if the timeline is the reason you called.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I will not quote a San Tan Valley rent. Many neighborhoods were built with their own associations before there was a town government. The association may still control the rental, even now that the town exists.',
        'County services were scheduled to continue through June 30, 2026. Confirm who provides water, sewer, police, and fire for the specific house before you underwrite it.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Queen Creek', href: '/communities/queen-creek/', hook: 'A separate town. A Queen Creek ZIP is not the same as this town.' },
        { name: 'Apache Junction', href: '/communities/apache-junction/', hook: 'North of San Tan Valley, with its own city guide.' },
        { name: 'Gilbert', href: '/communities/gilbert/', hook: 'Agritopia and the Gilbert town guide.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'For years San Tan Valley was an unincorporated census designated place in Pinal County. On September 17, 2025, the Board of Supervisors approved the incorporation resolution. The Census boundary file dates the new town to September 24, 2025.',
      'The 2025 Gazetteer still lists San Tan Valley CDP at 75.793 square miles of land. I am labeling that figure as the CDP measurement in that file, not as a surveyed town limit I measured myself.',
    ],
    sources: [
      { label: 'Pinal County Board of Supervisors minutes, September 17, 2025', url: minutes },
      { label: 'U.S. Census Bureau, 2025 boundary change file for Arizona', url: boundary },
      { label: gazetteerLabel, url: censusGazetteer },
    ],
  },
  areas: [
    {
      name: 'The town',
      text: 'Pinal County lists San Tan Valley as a town. The Census boundary file places it in Pinal County. It is not part of the Town of Queen Creek.',
      sources: [
        { label: 'Pinal County, cities and towns', url: countyTowns },
        { label: 'U.S. Census Bureau, 2025 boundary change file for Arizona', url: boundary },
        { label: 'Queen Creek guide on this site', url: '/communities/queen-creek/' },
      ],
    },
    {
      name: 'Mailing addresses',
      text: 'People use San Tan Valley and Queen Creek mailing addresses in this part of Pinal County. The town limit and the ZIP code are different maps. Confirm the address.',
      sources: [{ label: 'Queen Creek guide on this site', url: '/communities/queen-creek/' }],
    },
  ],
  faqs: [
    {
      question: 'Is San Tan Valley a city?',
      answer:
        'It is a town. The Pinal County Board of Supervisors approved incorporation on September 17, 2025. The Census Bureau boundary file records San Tan Valley town as a new entity on September 24, 2025, replacing the CDP.',
    },
    {
      question: 'Is San Tan Valley in Queen Creek?',
      answer:
        'No. Queen Creek is a separate town. San Tan Valley is in Pinal County. A mailing address can still say Queen Creek. Confirm the address.',
    },
    {
      question: 'What is the population?',
      answer:
        'I am not publishing one. The Census city and town estimates file I used for July 1, 2025 does not list San Tan Valley. I will not paste an older unofficial number in its place.',
    },
    {
      question: 'Who provides local services?',
      answer:
        'Pinal County said it would continue providing services through June 30, 2026. Confirm water, sewer, police, and fire for the specific house.',
    },
  ],
  bibliography: [
    { label: 'U.S. Census Bureau, 2025 boundary change file for Arizona', url: boundary },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'Pinal County Board of Supervisors minutes, September 17, 2025', url: minutes },
    { label: 'Pinal County news, San Tan Valley incorporation', url: countyNews },
    { label: 'Pinal County, cities and towns', url: countyTowns },
  ],
  otherCities: otherCityLinks('san-tan-valley'),
  place: {
    foundingDate: '2025-09-24',
    containedIn: ['Pinal County'],
  },
};
