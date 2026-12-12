import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const faq = 'https://www.tempe.gov/government/community-services/tempe-history-museum/history-and-research/tempe-history-faq';
const timeline =
  'https://www.tempe.gov/government/community-services/tempe-history-museum/history-and-research/timeline-of-tempe-history';

export const tempe: CityHub = {
  slug: 'tempe',
  name: 'Tempe',
  title: 'Tempe, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Tempe, Arizona: incorporation in 1894, the July 1, 2025 population estimate, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Tempe is a city in Maricopa County, between Phoenix, Scottsdale, Mesa, and Chandler. I work with buyers, sellers, and investors here.',
    'The history museum separates a founding year from the incorporation date. I am keeping that distinction.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '190,571',
      sources: [{ label: populationLabel, url: censusPopulation }],
    },
    {
      label: 'Land area',
      value: '39.97 square miles in the Census Bureau 2025 Gazetteer.',
      figure: '39.97',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'Incorporated',
      value: 'November 26, 1894. The museum says the commonly accepted founding year is 1871.',
      figure: '1894',
      support: 'Incorporated November 26, 1894. Founding year 1871.',
      sources: [{ label: 'Tempe History Museum, history FAQs', url: faq }],
    },
  ],
  topics: [
    {
      title: 'Founded and incorporated',
      paragraphs: [
        'The Tempe History Museum says the commonly accepted establishment date is 1871, when Charles Hayden built the first building on his homestead. It says the Maricopa County Board of Supervisors voted to incorporate Tempe on November 26, 1894.',
        'The museum timeline says incorporated Tempe was 1.8 square miles at that time. The Census 2025 Gazetteer lists 39.97 square miles of land now. The original town and the city limits are not the same map.',
      ],
      confirm: 'Confirm the address is inside Tempe if services or taxes depend on it.',
      sources: [
        { label: 'Tempe History Museum, history FAQs', url: faq },
        { label: 'Tempe History Museum, timeline', url: timeline },
        { label: gazetteerLabel, url: censusGazetteer },
      ],
    },
    {
      title: 'Schools and HOAs',
      paragraphs: [
        'Tempe has more than one public school district touching it, and Arizona State University is in the city. I do not publish school ratings, and I will not assign a campus from the city name.',
        'Tempe is not one homeowners association. Condos near the university and single family neighborhoods do not share one set of rules.',
      ],
      confirm: 'Look up the address with the district, and read any association documents before you rely on a rental plan.',
      sources: [{ label: 'Tempe History Museum, timeline', url: timeline }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the home, I represent you. Tempe houses near the original town, near the university, and near the city edge do not sell for one reason. We start with the address.',
        'A sale directly to me is a principal purchase. I am not your agent on that path. Compare it with a listing if speed or an as-is sale is the actual goal.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I do not publish a Tempe rent average. A house rented to students and a house rented to a long term household are different underwriting, and some associations limit rentals.',
        'Bring the address and the documents. I will not fill the gap with a citywide guess.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Mesa', href: '/communities/mesa/', hook: 'East of Tempe. Eastmark, Las Sendas, and Cadence.' },
        { name: 'Chandler', href: '/communities/chandler/', hook: 'South of Tempe.' },
        { name: 'Scottsdale', href: '/communities/scottsdale/', hook: 'North of Tempe.' },
        { name: 'Phoenix', href: '/communities/phoenix/', hook: 'West of Tempe.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The museum timeline marks 1871 as the recognized establishment of Tempe and says the county board incorporated the town in 1894. Dr. Fenn J. Hart is named as the first mayor on that timeline. The FAQ pins the vote to November 26, 1894, and cites the minutes of the Maricopa County Board of Supervisors.',
      'The Census Bureau\'s July 1, 2025 estimate for Tempe city is 190,571.',
    ],
    sources: [
      { label: 'Tempe History Museum, history FAQs', url: faq },
      { label: 'Tempe History Museum, timeline', url: timeline },
      { label: populationLabel, url: censusPopulation },
    ],
  },
  areas: [
    {
      name: 'The 1894 town',
      text: 'The museum timeline says incorporated Tempe was 1.8 square miles in 1894. That is the historic municipality, not the current city.',
      sources: [{ label: 'Tempe History Museum, timeline', url: timeline }],
    },
    {
      name: 'The city today',
      text: 'The Census 2025 Gazetteer lists 39.97 square miles of land. Use the address when you need the current limit, a school, or an association.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
  ],
  faqs: [
    {
      question: 'When was Tempe incorporated?',
      answer:
        'November 26, 1894, when the Maricopa County Board of Supervisors voted to incorporate the town. The museum says 1871 is the commonly accepted founding year, which is earlier.',
    },
    {
      question: 'How many people live in Tempe?',
      answer: 'The Census Bureau July 1, 2025 population estimate for Tempe city is 190,571.',
    },
    {
      question: 'How big is Tempe?',
      answer:
        'The Census 2025 Gazetteer lists 39.97 square miles of land. The museum says the incorporated town in 1894 was 1.8 square miles.',
    },
    {
      question: 'Do you publish Tempe home prices here?',
      answer: 'No. Ask me about one house. I am not publishing a citywide price or listing count.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'Tempe History Museum, history FAQs', url: faq },
    { label: 'Tempe History Museum, timeline', url: timeline },
  ],
  otherCities: otherCityLinks('tempe'),
  place: {
    foundingDate: '1894-11-26',
    containedIn: ['Maricopa County'],
  },
};
