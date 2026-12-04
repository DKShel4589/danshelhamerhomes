import { cities, filled, site } from './site';

function orTodo(value: string): string {
  return filled(value) ? value.trim() : 'TODO';
}

/** RealEstateAgent + LocalBusiness. Unknown contact fields stay the literal placeholder TODO. */
export function agentJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    '@id': `${site.url}/#dan-shelhamer`,
    name: site.name,
    url: site.url,
    image: new URL(site.headshot, site.url).href,
    description: site.shortBio,
    telephone: orTodo(site.phone),
    email: orTodo(site.email),
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Arizona real estate license',
      value: orTodo(site.licenseNumber),
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: orTodo(site.brokerageStreet),
      addressLocality: orTodo(site.brokerageCity),
      addressRegion: 'AZ',
      postalCode: orTodo(site.brokeragePostalCode),
      addressCountry: 'US',
    },
    areaServed: cities.map((city) => ({
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'State',
        name: 'Arizona',
      },
    })),
    worksFor: {
      '@type': 'Organization',
      name: site.brokerage,
    },
    memberOf: {
      '@type': 'Organization',
      name: site.team,
    },
  };
}
