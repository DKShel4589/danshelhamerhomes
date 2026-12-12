import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const facts = 'https://www.paradisevalleyaz.gov/455/Basic-Town-Facts';
const history = 'https://paradisevalleyaz.gov/95/Town-History';

export const paradiseValley: CityHub = {
  slug: 'paradise-valley',
  name: 'Paradise Valley',
  title: 'Paradise Valley, Arizona | Dan Shelhamer',
  description:
    'A plain guide to the Town of Paradise Valley, Arizona: incorporation in 1961, the July 1, 2025 population estimate, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Paradise Valley is its own town in Maricopa County, between Phoenix and Scottsdale. It is not a neighborhood of either city.',
    'I work with buyers, sellers, and investors here. The town is small, and the rules were written to keep it residential.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '12,251 in the Census Bureau July 1, 2025 estimate. The town facts page still lists 12,658 from the 2020 Census.',
      figure: '12,251',
      support: 'July 1, 2025 Census estimate. The town page lists the 2020 Census figure of 12,658.',
      sources: [
        { label: populationLabel, url: censusPopulation },
        { label: 'Town of Paradise Valley, basic town facts', url: facts },
      ],
    },
    {
      label: 'Land area',
      value: '15.38 square miles in the Census Bureau 2025 Gazetteer.',
      figure: '15.38',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'Incorporated',
      value: 'May 24, 1961',
      figure: '1961',
      support: 'May 24, 1961',
      sources: [
        { label: 'Town of Paradise Valley, basic town facts', url: facts },
        { label: 'Town of Paradise Valley, town history', url: history },
      ],
    },
  ],
  topics: [
    {
      title: 'A separate town',
      paragraphs: [
        'The town history page says residents in the late 1950s feared annexation by Phoenix or Scottsdale. Their stated goals were a one house per acre minimum, an entirely residential area, and limited government. The Maricopa County Board of Supervisors granted incorporation on May 24, 1961.',
        'That history is not a current zoning opinion. The one acre goal is what the founders wanted. Confirm the zoning on the lot you are buying. The town facts page lists incorporation as May 24, 1961, and it lists the 2020 Census population as 12,658. The July 1, 2025 Census estimate is 12,251.',
      ],
      confirm: 'Read the current zoning for the parcel. Do not treat the 1961 goal as the rule on every lot without checking.',
      sources: [
        { label: 'Town of Paradise Valley, town history', url: history },
        { label: 'Town of Paradise Valley, basic town facts', url: facts },
        { label: populationLabel, url: censusPopulation },
      ],
    },
    {
      title: 'Schools and associations',
      paragraphs: [
        'I do not publish school ratings. A Paradise Valley address is not a school assignment. Confirm the district for that street.',
        'The town is not one homeowners association. Some streets have an association and some do not. There is no townwide dues number on this page.',
      ],
      confirm: 'Look up the school by address, and read any association documents with the purchase contract.',
      sources: [{ label: 'Town of Paradise Valley, town history', url: history }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the house, I represent you. Paradise Valley sales are lumpy because the town is small. A median for the whole town can swing when a few houses close. I would rather price the house in front of us.',
        'A direct purchase by me is a principal sale. I am not your agent in that role. Compare it with a listing if you want both paths in writing.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'The founders wanted the town to stay residential. Whether a rental is allowed is a zoning and association question for that lot, not a slogan.',
        'I will not quote a Paradise Valley cap rate on this page. Bring the address.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Scottsdale', href: '/communities/scottsdale/', hook: 'The city on the town\'s east side.' },
        { name: 'Phoenix', href: '/communities/phoenix/', hook: 'The city on the town\'s west side.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The town history page says a citizens committee took an incorporation petition to the Maricopa County Board of Supervisors in April 1961, and that incorporation was granted on May 24, 1961. The basic facts page lists the same date.',
      'The Census 2025 Gazetteer lists 15.38 square miles of land.',
    ],
    sources: [
      { label: 'Town of Paradise Valley, town history', url: history },
      { label: 'Town of Paradise Valley, basic town facts', url: facts },
      { label: gazetteerLabel, url: censusGazetteer },
    ],
  },
  areas: [
    {
      name: 'The town',
      text: 'Paradise Valley is one town of 15.38 square miles of land in the 2025 Gazetteer. It is not a district inside Phoenix or Scottsdale, even though those cities border it.',
      sources: [
        { label: gazetteerLabel, url: censusGazetteer },
        { label: 'Town of Paradise Valley, town history', url: history },
      ],
    },
  ],
  faqs: [
    {
      question: 'When was Paradise Valley incorporated?',
      answer: 'May 24, 1961. That date is on the town facts page and the town history page.',
    },
    {
      question: 'Is Paradise Valley part of Phoenix or Scottsdale?',
      answer:
        'No. The town history page says residents incorporated so they would not be annexed by Phoenix or Scottsdale. It is a separate town.',
    },
    {
      question: 'What is the population?',
      answer:
        'The Census Bureau July 1, 2025 estimate is 12,251. The town facts page lists 12,658 from the 2020 Census. I am not averaging them.',
    },
    {
      question: 'Is every lot one acre?',
      answer:
        'The founders\' goal, as the history page states it, was a one house per acre minimum. Confirm the zoning on the specific lot. I am not saying every parcel matches that goal today.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'Town of Paradise Valley, basic town facts', url: facts },
    { label: 'Town of Paradise Valley, town history', url: history },
  ],
  otherCities: otherCityLinks('paradise-valley'),
  place: {
    foundingDate: '1961-05-24',
    containedIn: ['Maricopa County'],
  },
};
