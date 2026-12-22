import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const history = 'https://www.gilbertaz.gov/about-us/history';
const planning =
  'https://alex.gilbertaz.gov/performance-management-program/';
const gps = 'https://www.gilbertschools.net/our-schools/boundary-maps';
const agritopia = '/communities/agritopia/';
const powerRanch = '/communities/power-ranch/';

export const gilbert: CityHub = {
  slug: 'gilbert',
  name: 'Gilbert',
  title: 'Gilbert, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Gilbert, Arizona: the July 1, 2025 population estimate, town land area, Agritopia, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Gilbert is a town in the East Valley. I work with buyers, sellers, and investors here, including in Agritopia.',
    'This page stays with facts I can point to. I do not publish school ratings, rent numbers, or a median price for the whole town.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '287,285',
      sources: [{ label: populationLabel, url: censusPopulation }],
    },
    {
      label: 'Land area',
      value: '68.786 square miles in the Census Bureau 2025 Gazetteer.',
      figure: '68.786',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'Incorporated',
      value: 'July 6, 1920',
      figure: '1920',
      support: 'July 6, 1920',
      sources: [{ label: 'Town of Gilbert, History', url: history }],
    },
  ],
  topics: [
    {
      title: 'Town limits and the planning area',
      paragraphs: [
        'The town history page says Gilbert was incorporated on July 6, 1920. A rail siding was established in 1902 on land owned by William "Bobby" Gilbert, and the town grew around that siding.',
        'The town open data page separates the incorporated area from the municipal planning area. It lists about 68.9 square miles for census style figures and 72.6 square miles for the planning area, and it says to use the planning area for most instances. The Census 2025 Gazetteer lists 68.786 square miles of land. Those are different measurements. A Gilbert mailing address is not the same test as the town limit.',
      ],
      confirm: 'Confirm the specific address on the town map before you assume it gets town services.',
      sources: [
        { label: 'Town of Gilbert, History', url: history },
        { label: 'Town of Gilbert open data, performance management', url: planning },
        { label: gazetteerLabel, url: censusGazetteer },
      ],
    },
    {
      title: 'Schools',
      paragraphs: [
        'Gilbert Public Schools publishes boundary maps and a school finder that looks up an address. The district site says free busing is for students who live inside the boundary of the school they attend, and open enrollment is a separate choice.',
        'I do not publish school ratings. A Gilbert address is not automatically a Gilbert Public Schools address. The finder is the check.',
      ],
      confirm: 'Type the address into the district school finder, and ask any other district that might cover that street.',
      sources: [{ label: 'Gilbert Public Schools, boundary maps', url: gps }],
    },
    {
      title: 'HOAs',
      paragraphs: [
        'Gilbert is not one homeowners association. Agritopia is one planned neighborhood inside the town, and it has its own rules. Other neighborhoods have their own associations, or none.',
        'I do not have a townwide dues number, and I will not invent one.',
      ],
      confirm: 'Read the resale documents for that house. Confirm the association, the current dues, and any extra assessment.',
      sources: [{ label: 'Agritopia guide on this site', url: agritopia }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'If I list the house, I represent you. We still start with the address: town limits, the association if there is one, and what a buyer will be able to confirm.',
        'A direct cash offer is a different job. In that case I am the buyer, not your agent. Compare both on the cash offer page before you decide which problem you are solving.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I will not quote a rent or a cap rate for "Gilbert" as if the town were one property. The association rules, the town zoning for that parcel, and the lease you can actually get are the numbers that matter.',
        'Agritopia is a planned neighborhood around a working urban farm. That is a specific place, not a stand-in for every rental in town. Read that guide, then we can look at a particular house.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'In Gilbert',
      guides: [
        {
          name: 'Agritopia',
          href: agritopia,
          hook: 'A planned neighborhood built around a working urban farm.',
        },
        {
          name: 'Power Ranch',
          href: powerRanch,
          hook: 'A master-planned community in southeast Gilbert with lakes, trails and 12 neighborhoods.',
        },
      ],
    },
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Chandler', href: '/communities/chandler/', hook: 'The city on Gilbert\'s west side.' },
        { name: 'Mesa', href: '/communities/mesa/', hook: 'Eastmark, Las Sendas, and Cadence at Gateway.' },
        { name: 'Queen Creek', href: '/communities/queen-creek/', hook: 'Town limits, Harvest, and Encanterra.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The town history page traces Gilbert to a 1902 rail siding on William Gilbert\'s land, on the line the Arizona Eastern Railway wanted between Phoenix and Florence. The same page says the town was incorporated on July 6, 1920.',
      'The Census Bureau\'s July 1, 2025 estimate for Gilbert town is 287,285. I am not going to describe that growth with a ranking or a slogan. The number is the number.',
    ],
    sources: [
      { label: 'Town of Gilbert, History', url: history },
      { label: populationLabel, url: censusPopulation },
    ],
  },
  areas: [
    {
      name: 'Agritopia',
      text: 'Agritopia is a planned neighborhood in Gilbert built around a working urban farm. The guide on this site covers what is public and what is resident only. It is one neighborhood, not the whole town.',
      sources: [{ label: 'Agritopia guide on this site', url: agritopia }],
    },
    {
      name: 'Incorporated town and the planning area',
      text: 'The town open data page says the incorporated area and the municipal planning area are not the same size. Use the address, not the word Gilbert on a mailing label, when you need to know which rules apply.',
      sources: [{ label: 'Town of Gilbert open data, performance management', url: planning }],
    },
  ],
  faqs: [
    {
      question: 'When was Gilbert incorporated?',
      answer: 'July 6, 1920. That date is on the Town of Gilbert history page.',
    },
    {
      question: 'How many people live in Gilbert?',
      answer:
        'The Census Bureau July 1, 2025 population estimate for Gilbert town is 287,285. That is an estimate for the town, not a count of every mailing address that says Gilbert.',
    },
    {
      question: 'Is every Gilbert address in Gilbert Public Schools?',
      answer:
        'No. Gilbert Public Schools looks up a boundaried school by address. Confirm the street on the district finder.',
    },
    {
      question: 'Is Gilbert one HOA?',
      answer:
        'No. Associations are neighborhood by neighborhood. Agritopia is one planned neighborhood with its own guide. Read the resale documents for the house you are considering.',
    },
    {
      question: 'Do you publish Gilbert home prices on this page?',
      answer:
        'No. I am not publishing listing counts or prices here. If you want a value on one house, use the home value form or ask me.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'Town of Gilbert, History', url: history },
    { label: 'Town of Gilbert open data, performance management', url: planning },
    { label: 'Gilbert Public Schools, boundary maps', url: gps },
    { label: 'Agritopia guide on this site', url: agritopia },
  ],
  otherCities: otherCityLinks('gilbert'),
  place: {
    foundingDate: '1920-07-06',
  },
};
