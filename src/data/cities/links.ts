/** Other published city pages. Each hub drops itself. */
const published = [
  { name: 'Mesa', href: '/communities/mesa/' },
  { name: 'Gilbert', href: '/communities/gilbert/' },
  { name: 'Chandler', href: '/communities/chandler/' },
  { name: 'Tempe', href: '/communities/tempe/' },
  { name: 'Scottsdale', href: '/communities/scottsdale/' },
  { name: 'Phoenix', href: '/communities/phoenix/' },
  { name: 'Paradise Valley', href: '/communities/paradise-valley/' },
  { name: 'Queen Creek', href: '/communities/queen-creek/' },
  { name: 'Apache Junction', href: '/communities/apache-junction/' },
  { name: 'San Tan Valley', href: '/communities/san-tan-valley/' },
  { name: 'Surprise', href: '/communities/surprise/' },
  { name: 'Goodyear', href: '/communities/goodyear/' },
] as const;

export function otherCityLinks(slug: string): { name: string; href: string }[] {
  return published.filter((city) => !city.href.includes(`/${slug}/`));
}

export const censusPopulation =
  'https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_4.csv';

export const censusGazetteer =
  'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_gaz_place_04.txt';

export const populationLabel =
  'U.S. Census Bureau, Population Estimates Program, July 1, 2025 vintage (sub-est2025_4.csv)';

export const gazetteerLabel = 'U.S. Census Bureau 2025 Gazetteer, Arizona places';
