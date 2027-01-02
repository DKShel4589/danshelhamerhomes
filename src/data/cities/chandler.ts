import type { CityHub } from './types';
import { censusGazetteer, censusPopulation, gazetteerLabel, otherCityLinks, populationLabel } from './links';

const incorporated = 'https://www.chandleraz.gov/blog/then-and-now-incorporation-chandler';
const history = 'https://www.chandleraz.gov/explore/arts-and-culture/history-of-chandler';
const handbook =
  'https://www.chandleraz.gov/sites/default/files/departments/city-clerk/City-of-Chandler-Board-and-Commission-Member-Handbook-2026.pdf';
const profile = 'https://www.chandleraz.gov/explore/about-chandler/community-profile-and-demographics';
const cusd = 'https://www.cusd80.com/parents-students/enroll/boundary-maps';

export const chandler: CityHub = {
  slug: 'chandler',
  name: 'Chandler',
  title: 'Chandler, Arizona | Dan Shelhamer',
  description:
    'A plain guide to Chandler, Arizona: the 1920 incorporation, the July 1, 2025 population estimate, schools by address, and what to check before you buy, sell, or invest. From Dan Shelhamer.',
  intro: [
    'Chandler is a city in the East Valley, between Tempe, Gilbert, and the south side of the metro. I work with buyers, sellers, and investors here.',
    'The city\'s own pages do not all use the same sentence for 1920. I will show you both wordings instead of smoothing them into one story.',
  ],
  updatedLabel: 'December 12, 2026',
  stats: [
    {
      label: 'Population',
      value: '278,748',
      sources: [{ label: populationLabel, url: censusPopulation }],
    },
    {
      label: 'Land area',
      value: '65.703 square miles in the Census Bureau 2025 Gazetteer.',
      figure: '65.703',
      support: 'Square miles of land in the 2025 Gazetteer.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
    {
      label: 'Incorporated',
      value: '1920. The city\'s incorporation article dates legal incorporation to February 16, 1920.',
      figure: '1920',
      support: 'Legal incorporation dated February 16, 1920 on the city article.',
      sources: [{ label: 'City of Chandler, Then and Now: The Incorporation of Chandler', url: incorporated }],
    },
  ],
  topics: [
    {
      title: 'Founded, then incorporated',
      paragraphs: [
        'The city history page says Dr. A.J. Chandler opened the townsite office on May 17, 1912. The 2026 board and commission handbook uses that same founding date, then says citizens voted in 1920 to become the Town of Chandler, and that Chandler\'s status was upgraded from town to city in 1954.',
        'The city\'s February 2020 article says the town was legally incorporated on February 16, 1920. The longer history page says Arthur Price drafted a charter and that in May 1920 citizens voted to incorporate. I am not going to pick a day the city itself describes two ways. The year on both pages is 1920.',
      ],
      confirm: 'If a form asks for an incorporation date, use the city\'s February 16, 1920 article and keep the May wording from the history page in mind.',
      sources: [
        { label: 'City of Chandler, History of Chandler', url: history },
        { label: 'City of Chandler, Then and Now: The Incorporation of Chandler', url: incorporated },
        { label: 'City of Chandler, 2026 Board and Commission Member Handbook', url: handbook },
      ],
    },
    {
      title: 'Schools',
      paragraphs: [
        'Chandler Unified School District says students are assigned to an attendance boundary school by street address, and it publishes boundary maps.',
        'I do not publish school ratings, and I do not treat the city limit as a school boundary.',
      ],
      confirm: 'Look up the address on the Chandler Unified map, and ask if another district also covers that street.',
      sources: [{ label: 'Chandler Unified School District, boundary maps', url: cusd }],
    },
    {
      title: 'HOAs',
      paragraphs: [
        'Chandler is not one homeowners association. Downtown, older neighborhoods, and newer subdivisions do not share one set of dues.',
        'The city profile page says Chandler was founded in 1912 and incorporated in 1920. That history does not tell you the dues on a particular house.',
      ],
      confirm: 'Read the resale documents. Confirm whether there is an association, what the current dues are, and whether a special assessment is in place.',
      sources: [{ label: 'City of Chandler, community profile', url: profile }],
    },
  ],
  audiences: [
    {
      id: 'selling',
      title: 'If you are selling',
      paragraphs: [
        'A listing means I represent you. Preparation, showings, and which offer you take stay in your control. The city\'s age, from a 1912 townsite to neighborhoods built much later, is a reason to talk about the specific house instead of a citywide price.',
        'If you want a direct sale to me, I am the principal buyer on that path, not your agent. The cash offer page is where I compare the two.',
      ],
    },
    {
      id: 'investing',
      title: 'If you are investing',
      paragraphs: [
        'I will not give you a Chandler rent average on this page. An older house near the original townsite and a house in a newer subdivision are not the same investment, even when both say Chandler.',
        'Start with zoning for that parcel, any association rental limits, and the rent you can document for that house. Then we can talk.',
      ],
    },
  ],
  guideGroups: [
    {
      name: 'In Chandler',
      guides: [
        {
          name: 'Ocotillo',
          href: '/communities/ocotillo/',
          hook: 'A master-planned community in south Chandler built around lakes, with golf and Downtown Ocotillo.',
        },
        {
          name: 'Fulton Ranch',
          href: '/communities/fulton-ranch/',
          hook: 'A lake community in south Chandler with named parcels and The Island custom home parcel.',
        },
      ],
    },
    {
      name: 'Nearby guides',
      guides: [
        { name: 'Gilbert', href: '/communities/gilbert/', hook: 'Agritopia and the town guide.' },
        { name: 'Tempe', href: '/communities/tempe/', hook: 'The city on Chandler\'s north side.' },
        { name: 'Mesa', href: '/communities/mesa/', hook: 'Eastmark, Las Sendas, and Cadence at Gateway.' },
        { name: 'Queen Creek', href: '/communities/queen-creek/', hook: 'Town limits, Harvest, and Encanterra.' },
      ],
    },
  ],
  history: {
    paragraphs: [
      'The city history page starts with Dr. Alexander John Chandler buying land south of Mesa in 1891, building an irrigation system, and later subdividing the ranch. It says the townsite office opened on May 17, 1912, and that the Hotel San Marcos opened on November 22, 1913.',
      'The same page says that by 1920 the town had more than 1,000 residents and that citizens voted to incorporate. The city\'s incorporation article puts the legal date at February 16, 1920. The handbook says the status changed from town to city in 1954.',
      'The Census Bureau\'s July 1, 2025 estimate for Chandler city is 278,748. The 2025 Gazetteer lists 65.703 square miles of land.',
    ],
    sources: [
      { label: 'City of Chandler, History of Chandler', url: history },
      { label: 'City of Chandler, Then and Now: The Incorporation of Chandler', url: incorporated },
      { label: 'City of Chandler, 2026 Board and Commission Member Handbook', url: handbook },
      { label: populationLabel, url: censusPopulation },
      { label: gazetteerLabel, url: censusGazetteer },
    ],
  },
  areas: [
    {
      name: 'The original townsite',
      text: 'The city history page describes a townsite laid out around a central park, with the Hotel San Marcos as an early landmark. That is the historic core. It is not a description of every Chandler subdivision built since.',
      sources: [{ label: 'City of Chandler, History of Chandler', url: history }],
    },
    {
      name: 'The city as a whole',
      text: 'The Census 2025 Gazetteer puts Chandler city at 65.703 square miles of land. A mailing address that says Chandler can still be worth checking against the city limit and the school map.',
      sources: [{ label: gazetteerLabel, url: censusGazetteer }],
    },
  ],
  faqs: [
    {
      question: 'When was Chandler incorporated?',
      answer:
        'The city\'s incorporation article says February 16, 1920. The history page says citizens voted to incorporate in May 1920. Both pages put incorporation in 1920. The 2026 handbook says Chandler became a city in 1954, after being a town.',
    },
    {
      question: 'When was the townsite founded?',
      answer:
        'The city history page says Dr. Chandler opened the townsite office on May 17, 1912. The community profile says the city was founded in 1912 and incorporated in 1920.',
    },
    {
      question: 'How many people live in Chandler?',
      answer: 'The Census Bureau July 1, 2025 population estimate for Chandler city is 278,748.',
    },
    {
      question: 'Which school serves a Chandler address?',
      answer:
        'Chandler Unified School District assigns a boundary school by street address. I do not publish ratings, and the city name alone is not the assignment.',
    },
    {
      question: 'Do you publish Chandler home prices here?',
      answer: 'No. Ask me about one address, or use the home value form. I am not putting a citywide price on this page.',
    },
  ],
  bibliography: [
    { label: populationLabel, url: censusPopulation },
    { label: gazetteerLabel, url: censusGazetteer },
    { label: 'City of Chandler, History of Chandler', url: history },
    { label: 'City of Chandler, Then and Now: The Incorporation of Chandler', url: incorporated },
    { label: 'City of Chandler, 2026 Board and Commission Member Handbook', url: handbook },
    { label: 'City of Chandler, community profile', url: profile },
    { label: 'Chandler Unified School District, boundary maps', url: cusd },
  ],
  otherCities: otherCityLinks('chandler'),
  place: {
    foundingDate: '1920-02-16',
  },
};
