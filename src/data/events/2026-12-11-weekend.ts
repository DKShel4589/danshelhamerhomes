import { eventIsCurrent, phoenixDateString } from '../communities/events.ts';
import type { CommunityEvent } from '../communities/types.ts';

/**
 * East Valley weekend guide for Dec. 11 to 13, 2026.
 * Swap this module for the next weekend. The page and homepage feature import it.
 * The guide stays up through its last day, then the Monday rebuild drops the cards.
 */
export const weekendGuideEndDate = '2026-12-13';
export const weekendVerifiedLabel = 'Dec. 10, 2026';

export const weekendTitle = 'Things to Do in the East Valley This Weekend (Dec. 11 to 13, 2026)';

export const weekendIntro =
  'The holiday season is in full swing across the Valley this weekend. Downtown Mesa has its biggest stretch of Merry Main Street, Tempe Town Lake hosts its annual boat parade, and there are free markets, lights and Santa visits from Scottsdale to Queen Creek.';

export const weekendEndedMessage = "This weekend's guide has ended. A new one is coming soon.";

export type WeekendEvent = {
  name: string;
  when: string;
  where: string;
  cost: string;
  description: string;
  url: string;
  startDate: string;
  endDate: string;
  locationName: string;
  streetAddress?: string;
  locality?: string;
  /** Set only when the visible cost says admission is free, or says it is not. */
  free?: boolean;
  /** Dollar amounts stated in the cost line. Omitted when no price is given. */
  prices?: string[];
};

export type WeekendGroup = {
  heading: string;
  events: WeekendEvent[];
};

export type FarmersMarket = {
  name: string;
  when: string;
  url: string;
  startDate: string;
  endDate: string;
};

export type HomepageHighlight = {
  name: string;
  lines: readonly string[];
};

const tz = '-07:00';

function at(day: string, time: string): string {
  return `${day}T${time}:00${tz}`;
}

export const weekendGroups: WeekendGroup[] = [
  {
    heading: 'Friday, Dec. 11',
    events: [
      {
        name: 'Mesa Christmas Market',
        when: 'Fri. Dec. 11 to Sun. Dec. 13, 5 to 9:30 p.m. each night',
        where: 'Mesa Drive Park & Ride, 420 E. Main St., Mesa',
        cost: 'Free to attend',
        description:
          'An open-air holiday market right across from the Mesa Temple, with handmade gifts, food vendors and live performances. Pair it with a walk through the temple lights next door.',
        url: 'https://www.themesachristmasmarket.com/',
        startDate: at('2026-12-11', '17:00'),
        endDate: at('2026-12-13', '21:30'),
        locationName: 'Mesa Drive Park & Ride',
        streetAddress: '420 E. Main St.',
        locality: 'Mesa',
        free: true,
      },
      {
        name: 'Mesa Santa Express',
        when: 'Fri. Dec. 11 to Sun. Dec. 13, 5 to 9 p.m.',
        where: 'Boards at the Mesa Christmas Market, 420 E. Main St., Mesa',
        cost: 'Free. Pick up a commemorative ride ticket at the market table (tables open at 4 p.m.) before getting in line.',
        description: 'A short holiday ride on a Valley Metro light rail car with Santa aboard. Pajamas welcome.',
        url: 'https://www.mesasantaexpress.com/mesa-santa-express-schedule',
        startDate: at('2026-12-11', '17:00'),
        endDate: at('2026-12-13', '21:00'),
        locationName: 'Mesa Christmas Market',
        streetAddress: '420 E. Main St.',
        locality: 'Mesa',
        free: true,
      },
      {
        name: 'Sticker Shogun at Mesa Arts Center',
        when: 'Fri. Dec. 11, 5 to 10 p.m. ("The Sticker Movie" screens at 6:30 and 8:30 p.m.)',
        where: 'Mesa Arts Center, 1 E. Main St., Mesa',
        cost: 'Free',
        description: 'A one-night Merry Main Street pop-up with a sticker swap, hands-on art, live music and film screenings.',
        url: 'https://www.mesaartscenter.com/show-details/sticker-shogun',
        startDate: at('2026-12-11', '17:00'),
        endDate: at('2026-12-11', '22:00'),
        locationName: 'Mesa Arts Center',
        streetAddress: '1 E. Main St.',
        locality: 'Mesa',
        free: true,
      },
      {
        name: 'Riparian After Dark',
        when: 'Nightly Dec. 11 to 22, 5:30 to 9 p.m. (last entry slot 8:30 p.m.)',
        where: 'Riparian Preserve at Water Ranch, 2757 E. Guadalupe Rd., Gilbert',
        cost: '$5 online plus fees, or $10 at the gate. Timed tickets required.',
        description:
          'An evening walk through the lit-up preserve with holiday displays and warm drinks from local vendors, plus snacks on weekends. The preserve lot closes at 4 p.m., so park at Southeast Regional Library or nearby lots.',
        url: 'https://www.gilbertaz.gov/departments/parks-and-recreation/special-events-and-permits/riparian-after-dark',
        startDate: at('2026-12-11', '17:30'),
        endDate: at('2026-12-22', '21:00'),
        locationName: 'Riparian Preserve at Water Ranch',
        streetAddress: '2757 E. Guadalupe Rd.',
        locality: 'Gilbert',
        free: false,
        prices: ['5', '10'],
      },
      {
        name: 'Queen Creek Feastival',
        when: 'Fri. Dec. 11, 5:30 to 9 p.m. (also Fridays Dec. 18 and 25)',
        where: 'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department, Queen Creek',
        cost: 'Free entry; food sold separately',
        description: 'A Friday night food truck gathering in Queen Creek. An easy, low-key dinner plan for the family.',
        url: 'https://visitqueencreekaz.com/events-calendar/',
        startDate: at('2026-12-11', '17:30'),
        endDate: at('2026-12-11', '21:00'),
        locationName: 'Ellsworth Loop Rd. and Aldecoa Dr.',
        streetAddress: 'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department',
        locality: 'Queen Creek',
        free: true,
      },
    ],
  },
  {
    heading: 'Saturday, Dec. 12',
    events: [
      {
        name: 'Queen Creek Family Market',
        when: 'Sat. Dec. 12, 9 a.m. to 2 p.m.',
        where: 'Schnepf Farms, 24810 S. Rittenhouse Rd., Queen Creek',
        cost: 'Free admission and parking',
        description:
          'A big outdoor market at Schnepf Farms with local vendors and food trucks. Good for knocking out holiday shopping in one stop.',
        url: 'https://queencreekfamilymarket.com/',
        startDate: at('2026-12-12', '09:00'),
        endDate: at('2026-12-12', '14:00'),
        locationName: 'Schnepf Farms',
        streetAddress: '24810 S. Rittenhouse Rd.',
        locality: 'Queen Creek',
        free: true,
      },
      {
        name: 'Road to Riches Santa at City Hall Car Show & Holiday Market',
        when: 'Sat. Dec. 12, 1 to 6 p.m.',
        where: 'Chandler City Hall, 240 S. Washington St., Chandler',
        cost: 'Free',
        description: 'A holiday car show and market around Chandler City Hall, with Santa and family activities in downtown Chandler.',
        url: 'https://www.chandleraz.gov/connection-and-impact/road-riches-santa-city-hall-car-show-and-holiday-market',
        startDate: at('2026-12-12', '13:00'),
        endDate: at('2026-12-12', '18:00'),
        locationName: 'Chandler City Hall',
        streetAddress: '240 S. Washington St.',
        locality: 'Chandler',
        free: true,
      },
      {
        name: 'The Jingle Belles: An Old Town Holiday Showcase',
        when: 'Sat. Dec. 12, 1 to 3 p.m. (also Sat. Dec. 19)',
        where: 'Old Town Scottsdale, near Brown Ave. and Main St.',
        cost: 'Free',
        description: "A free afternoon holiday performance and singalong, part of the city's Scottsdazzle season.",
        url: 'https://scottsdazzle.com/events/',
        startDate: at('2026-12-12', '13:00'),
        endDate: at('2026-12-12', '15:00'),
        locationName: 'Old Town Scottsdale',
        streetAddress: 'near Brown Ave. and Main St.',
        free: true,
      },
      {
        name: 'Fantasy of Lights Boat Parade',
        when: 'Sat. Dec. 12. Park opens 4 p.m., parade at 7 p.m., fireworks around 8:15 p.m., event ends 9 p.m.',
        where: 'Tempe Beach Park and Tempe Town Lake, Tempe',
        cost: 'Free to attend (paid special-event parking)',
        description:
          'Lit-up boats cruise across Tempe Town Lake, with a holiday market, Santa photos, food and a fireworks finale. Plan for crowds and consider light rail.',
        url: 'https://www.downtowntempe.com/events/fol-boat-parade',
        startDate: at('2026-12-12', '16:00'),
        endDate: at('2026-12-12', '21:00'),
        locationName: 'Tempe Beach Park and Tempe Town Lake',
        locality: 'Tempe',
        free: true,
      },
      {
        name: 'Winter at the Waterfront',
        when: 'Sat. Dec. 12, 6 to 9 p.m. (also Sat. Dec. 19)',
        where: 'Scottsdale Waterfront, 7135 E. Camelback Rd., Scottsdale',
        cost: 'Free',
        description: 'Canal-side holiday lights, the Scottsdazzle tree, live music, cocoa and pop-up shops.',
        url: 'https://community.scottsdaleaz.gov/260226666',
        startDate: at('2026-12-12', '18:00'),
        endDate: at('2026-12-12', '21:00'),
        locationName: 'Scottsdale Waterfront',
        streetAddress: '7135 E. Camelback Rd.',
        locality: 'Scottsdale',
        free: true,
      },
    ],
  },
  {
    heading: 'Sunday, Dec. 13',
    events: [
      {
        name: 'Santa Paws: Pet Photos with Santa',
        when: 'Sun. Dec. 13, noon to 4 p.m. (also Sun. Dec. 20)',
        where: 'Plaza at Mesa City Center, Mesa',
        cost: 'Free',
        description: 'Bring your dog for a holiday photo with Santa. This is the one Merry Main Street activity where pets are welcome.',
        url: 'https://www.visitmesa.com/events/annual-events/merry-main-street/',
        startDate: at('2026-12-13', '12:00'),
        endDate: at('2026-12-13', '16:00'),
        locationName: 'Plaza at Mesa City Center',
        locality: 'Mesa',
        free: true,
      },
    ],
  },
  {
    heading: 'All weekend (ticketed holiday nights)',
    events: [
      {
        name: 'Christmas at Schnepf Farms',
        when: 'Thursdays to Sundays, 5 to 10 p.m. (runs through Dec. 27; closed Christmas Day)',
        where: 'Schnepf Farms, 24810 S. Rittenhouse Rd., Queen Creek',
        cost: '$19.95 to $27.95 per person depending on date and time; ages 2 and under free. Buy tickets in advance.',
        description: 'A farm holiday night with lights, ice skating, rides and Santa.',
        url: 'https://www.schnepfchristmas.com/',
        startDate: at('2026-12-11', '17:00'),
        endDate: at('2026-12-27', '22:00'),
        locationName: 'Schnepf Farms',
        streetAddress: '24810 S. Rittenhouse Rd.',
        locality: 'Queen Creek',
        free: false,
        prices: ['19.95', '27.95'],
      },
      {
        name: 'Vertuccio Farms Christmas Fest',
        when: 'Nightly through Dec. 23, gates open 5:30 p.m.; closes 10 p.m. Fri. and Sat., 9:30 p.m. Sun. Santa photos Dec. 11 to 13.',
        where: 'Vertuccio Farms, Mesa (see organizer site for directions)',
        cost: '$15 per person; $3 off with military or first responder ID, $2 off for ages 65 and up',
        description: 'A walk-through holiday lights night on a working farm in southeast Mesa.',
        url: 'https://vertucciofarms.com/events/vertuccio-farms-christmas-fest/',
        startDate: at('2026-12-11', '17:30'),
        endDate: at('2026-12-23', '22:00'),
        locationName: 'Vertuccio Farms',
        locality: 'Mesa',
        free: false,
        prices: ['15'],
      },
    ],
  },
];

export const farmersMarkets: FarmersMarket[] = [
  {
    name: 'Downtown Mesa Farmers Market',
    when: 'Sat. 8 a.m. to noon',
    url: 'https://dtmesafarmersmarket.com/',
    startDate: at('2026-12-12', '08:00'),
    endDate: at('2026-12-12', '12:00'),
  },
  {
    name: 'Gilbert Farmers Market (Chandler-Gilbert Community College campus)',
    when: 'Sat. 8 a.m. to noon',
    url: 'https://gilbertmarket.com/',
    startDate: at('2026-12-12', '08:00'),
    endDate: at('2026-12-12', '12:00'),
  },
  {
    name: 'Heritage District Farmers Market, Gilbert',
    when: 'Sat. 8 a.m. to noon',
    url: 'https://azurbanag.org/heritage-district-farmers-market',
    startDate: at('2026-12-12', '08:00'),
    endDate: at('2026-12-12', '12:00'),
  },
  {
    name: 'Downtown Chandler Farmers Market',
    when: 'Sat. 9 a.m. to 1 p.m.',
    url: 'https://downtownchandler.org/farmers-market/market-info',
    startDate: at('2026-12-12', '09:00'),
    endDate: at('2026-12-12', '13:00'),
  },
  {
    name: 'Old Town Scottsdale Farmers Market',
    when: 'Sat. 8 a.m. to 1 p.m.',
    url: 'https://oldtownscottsdaleaz.com/discover/old-town-farmers-market/',
    startDate: at('2026-12-12', '08:00'),
    endDate: at('2026-12-12', '13:00'),
  },
  {
    name: 'Tempe City Hall Farmers Market',
    when: 'Sun. 8 a.m. to noon',
    url: 'https://www.downtowntempe.com/do/tempe-city-hall-farmers-market',
    startDate: at('2026-12-13', '08:00'),
    endDate: at('2026-12-13', '12:00'),
  },
];

export const homepageHighlights: HomepageHighlight[] = [
  {
    name: 'Fantasy of Lights Boat Parade',
    lines: [
      'Tempe Town Lake. Sat Dec 12.',
      'Free. Park opens 4 PM, parade 7 PM, fireworks around 8:15 PM.',
    ],
  },
  {
    name: 'Mesa Christmas Market plus the Mesa Santa Express',
    lines: ['Fri to Sun, 5 to 9:30 PM.', 'Both free.'],
  },
  {
    name: 'Riparian After Dark',
    lines: ['Gilbert. Nightly Dec 11 to 22, 5:30 to 9 PM.', '$5 online or $10 at the gate.'],
  },
];

/** True through Sunday Dec. 13, 2026 in America/Phoenix. False from Dec. 14 on. */
export function weekendGuideIsCurrent(today = phoenixDateString()): boolean {
  return eventIsCurrent({ endDate: weekendGuideEndDate } as CommunityEvent, today);
}

function placeNode(name: string, streetAddress?: string, locality?: string): Record<string, unknown> {
  const place: Record<string, unknown> = { '@type': 'Place', name };
  if (streetAddress || locality) {
    place.address = {
      '@type': 'PostalAddress',
      ...(streetAddress ? { streetAddress } : {}),
      ...(locality ? { addressLocality: locality } : {}),
    };
  }
  return place;
}

function cardEventNode(event: WeekendEvent): Record<string, unknown> {
  const node: Record<string, unknown> = {
    '@type': 'Event',
    name: event.name,
    startDate: event.startDate,
    endDate: event.endDate,
    location: placeNode(event.locationName, event.streetAddress, event.locality),
    url: event.url,
  };
  if (event.free !== undefined) node.isAccessibleForFree = event.free;
  if (event.prices?.length) {
    node.offers = event.prices.map((price) => ({
      '@type': 'Offer',
      price,
      priceCurrency: 'USD',
      url: event.url,
    }));
  }
  return node;
}

function marketEventNode(market: FarmersMarket): Record<string, unknown> {
  return {
    '@type': 'Event',
    name: market.name,
    startDate: market.startDate,
    endDate: market.endDate,
    location: placeNode(market.name),
    url: market.url,
  };
}

/** Event ItemList for the live guide. Null once the guide has ended, so the page emits no Event JSON-LD. */
export function weekendEventJsonLd(today = phoenixDateString()): Record<string, unknown> | null {
  if (!weekendGuideIsCurrent(today)) return null;
  const items = [
    ...weekendGroups.flatMap((group) => group.events.map(cardEventNode)),
    ...farmersMarkets.map(marketEventNode),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: weekendTitle,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item,
    })),
  };
}
