import { site } from '../site';
import { currentEvents } from './events';
import { LAST_VERIFIED_ISO } from './format';
import type { CommunityEvent, CommunityGuide, Favorite } from './types';

const personId = `${site.url}/#person`;
const businessId = `${site.url}/#dan-shelhamer`;

function streetish(address: string): boolean {
  return /\d/.test(address);
}

function eventNode(event: CommunityEvent, cityName: string): Record<string, unknown> {
  const node: Record<string, unknown> = {
    '@type': 'Event',
    name: event.name,
    startDate: event.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.where.split(',')[0],
      address: {
        '@type': 'PostalAddress',
        ...(event.streetAddress ? { streetAddress: event.streetAddress } : {}),
        addressLocality: event.locality ?? cityName,
        addressRegion: 'AZ',
        ...(event.postalCode ? { postalCode: event.postalCode } : {}),
        addressCountry: 'US',
      },
    },
    url: event.url,
  };
  if (event.endDate) node.endDate = event.endDate;
  if (event.isFree) node.isAccessibleForFree = true;
  if (event.organizer) {
    node.organizer = {
      '@type': 'Organization',
      name: event.organizer,
      ...(event.organizerUrl ? { url: event.organizerUrl } : {}),
    };
  }
  if (event.schemaDescription) node.description = event.schemaDescription;
  if (event.offerPrice) {
    node.offers = {
      '@type': 'Offer',
      price: event.offerPrice,
      priceCurrency: 'USD',
      url: event.url,
      availability: 'https://schema.org/InStock',
    };
  }
  return node;
}

function favoriteItem(favorite: Favorite, index: number, cityName: string): Record<string, unknown> {
  const item: Record<string, unknown> = {
    '@type': favorite.schemaType ?? 'Place',
    name: favorite.name,
    url: favorite.url,
  };
  if (streetish(favorite.address)) {
    item.address = {
      '@type': 'PostalAddress',
      streetAddress: favorite.address,
      addressLocality: favorite.locality ?? cityName,
      addressRegion: 'AZ',
      addressCountry: 'US',
    };
  }
  return {
    '@type': 'ListItem',
    position: index + 1,
    item,
  };
}

export function communityJsonLd(guide: CommunityGuide): Record<string, unknown> {
  const pageUrl = `${site.url}/communities/${guide.slug}/`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const placeId = `${pageUrl}#place`;
  const crumbItems: Record<string, unknown>[] = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name: 'Communities', item: `${site.url}/communities/` },
  ];
  if (guide.cityCrumbLinks) {
    crumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: guide.cityName,
      item: `${site.url}/communities/${guide.citySlug}/`,
    });
  }
  crumbItems.push({
    '@type': 'ListItem',
    position: crumbItems.length + 1,
    name: guide.name,
    item: pageUrl,
  });

  const favorites = guide.sections.flatMap((section) => section.favorites ?? []);
  const events = currentEvents(guide.sections.flatMap((section) => section.events ?? [])).filter(
    (event) => event.startDate,
  );

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: crumbItems,
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: guide.title,
      description: guide.description,
      dateModified: guide.verifiedIso ?? LAST_VERIFIED_ISO,
      isPartOf: { '@id': `${site.url}/#website` },
      author: { '@id': personId },
      publisher: { '@id': businessId },
      breadcrumb: { '@id': breadcrumbId },
      about: { '@id': placeId },
    },
    {
      '@type': 'Place',
      '@id': placeId,
      name: guide.name,
      url: pageUrl,
      address: {
        '@type': 'PostalAddress',
        ...(guide.streetAddress ? { streetAddress: guide.streetAddress } : {}),
        addressLocality: guide.cityName,
        addressRegion: 'AZ',
        postalCode: guide.postalCode,
        addressCountry: 'US',
      },
      containedInPlace: {
        '@type': 'City',
        name: guide.cityName,
        containedInPlace: { '@type': 'State', name: 'Arizona' },
      },
      sameAs: guide.officialUrl,
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.schemaAnswer ?? faq.answer },
      })),
    },
  ];

  if (favorites.length > 0) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${pageUrl}#favorites`,
      name: `Places in and near ${guide.name}`,
      itemListElement: favorites.map((favorite, index) => favoriteItem(favorite, index, guide.cityName)),
    });
  }

  for (const event of events) graph.push(eventNode(event, guide.cityName));

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function mesaHubJsonLd(description: string): Record<string, unknown> {
  const pageUrl = `${site.url}/communities/mesa/`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Communities', item: `${site.url}/communities/` },
          { '@type': 'ListItem', position: 3, name: 'Mesa', item: pageUrl },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Mesa Community Guides: Eastmark, Las Sendas, Cadence | Dan Shelhamer',
        description,
        dateModified: LAST_VERIFIED_ISO,
        isPartOf: { '@id': `${site.url}/#website` },
        author: { '@id': personId },
        publisher: { '@id': businessId },
        breadcrumb: { '@id': breadcrumbId },
        about: {
          '@type': 'City',
          name: 'Mesa',
          containedInPlace: { '@type': 'State', name: 'Arizona' },
        },
      },
    ],
  };
}
