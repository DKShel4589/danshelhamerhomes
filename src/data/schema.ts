import { cities, filled, headshotIsPlaceholder, site } from './site';

/** RealEstateAgent + LocalBusiness. Blank fields are omitted, never filled with a stand-in. */
export function agentJsonLd(): Record<string, unknown> {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    '@id': `${site.url}/#dan-shelhamer`,
    name: site.name,
    url: site.url,
    description: site.shortBio,
    slogan: site.tagline,
    areaServed: cities.map((city) => ({
      '@type': 'City',
      name: city.name,
      containedInPlace: { '@type': 'State', name: 'Arizona' },
    })),
    worksFor: {
      '@type': 'Organization',
      name: site.brokerage,
    },
  };

  if (filled(site.phone)) data.telephone = site.phone.trim();
  if (filled(site.email)) data.email = site.email.trim();
  if (!headshotIsPlaceholder) data.image = new URL(site.headshot, site.url).href;

  if (filled(site.licenseNumber)) {
    data.identifier = {
      '@type': 'PropertyValue',
      propertyID: 'Arizona real estate license',
      value: site.licenseNumber.trim(),
    };
  }

  const street = filled(site.brokerageStreet) ? site.brokerageStreet.trim() : '';
  const city = filled(site.brokerageCity) ? site.brokerageCity.trim() : '';
  const postalCode = filled(site.brokeragePostalCode) ? site.brokeragePostalCode.trim() : '';
  if (street || city || postalCode) {
    data.address = {
      '@type': 'PostalAddress',
      ...(street ? { streetAddress: street } : {}),
      ...(city ? { addressLocality: city } : {}),
      addressRegion: 'AZ',
      ...(postalCode ? { postalCode } : {}),
      addressCountry: 'US',
    };
  }

  return data;
}
