import { site } from '../site';
import type { CityHub } from './types';

export function cityHubJsonLd(hub: CityHub): Record<string, unknown> {
  const pageUrl = `${site.url}/communities/${hub.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Communities', item: `${site.url}/communities/` },
          { '@type': 'ListItem', position: 3, name: hub.name, item: pageUrl },
        ],
      },
      {
        '@type': 'City',
        name: hub.name,
        url: pageUrl,
        ...(hub.place.foundingDate ? { foundingDate: hub.place.foundingDate } : {}),
        ...(hub.place.containedIn?.length
          ? {
              containedInPlace: hub.place.containedIn.map((name) => ({
                '@type': 'AdministrativeArea',
                name,
              })),
            }
          : {}),
        address: {
          '@type': 'PostalAddress',
          addressLocality: hub.name,
          addressRegion: 'AZ',
          addressCountry: 'US',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: hub.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
}
