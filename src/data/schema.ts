import { cities, site } from './site';

const personId = `${site.url}/#person`;
const businessId = `${site.url}/#dan-shelhamer`;

/**
 * Sitewide entity graph. areaServed stays on the business node,
 * with the same city list the previous RealEstateAgent node used.
 */
export function entityJsonLd(imageUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Dan Shelhamer',
        jobTitle: 'REALTOR®',
        url: `${site.url}/about/`,
        image: imageUrl,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Arizona Real Estate Salesperson License',
          identifier: 'SA708630000',
          recognizedBy: {
            '@type': 'GovernmentOrganization',
            name: 'Arizona Department of Real Estate',
          },
        },
        worksFor: { '@id': businessId },
        memberOf: {
          '@type': 'Organization',
          name: 'Done Deal Realty',
        },
        knowsAbout: [
          'Assumable mortgages',
          'FHA loan assumption',
          'VA loan assumption',
          'New construction homes',
          'Cash home purchases',
          'Real estate investing',
        ],
        sameAs: [
          'https://www.linkedin.com/in/dan-shelhamer-33b01b37',
          'https://www.swifthometeam.com/team/daniel-shelhamer',
          'https://www.biggerpockets.com/users/dans89',
        ],
      },
      {
        '@type': ['RealEstateAgent', 'LocalBusiness'],
        '@id': businessId,
        name: 'Dan Shelhamer',
        url: `${site.url}/`,
        telephone: site.phone.trim(),
        areaServed: cities.map((city) => ({
          '@type': 'City',
          name: city.name,
          containedInPlace: { '@type': 'State', name: 'Arizona' },
        })),
        founder: { '@id': personId },
        parentOrganization: {
          '@type': 'RealEstateAgent',
          name: 'Done Deal Realty',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: `${site.url}/`,
        name: 'Dan Shelhamer',
        publisher: { '@id': businessId },
      },
    ],
  };
}
