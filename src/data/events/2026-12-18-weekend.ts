/**
 * East Valley weekend guide for Dec. 18 to 20, 2026.
 * Swap this module for the next weekend. The page and homepage feature import it.
 * The guide stays up through Monday, Dec. 21, 2026 at 6:00 AM America/Phoenix.
 */
export const weekendGuideExpiresAt = '2026-12-21T06:00:00-07:00';
export const weekendVerifiedLabel = 'Dec. 17, 2026';

export const weekendTitle = 'Things to Do in the East Valley This Weekend (Dec 18 to 20, 2026)';

export const weekendIntro =
  "It's the last full weekend before Christmas, and the East Valley has plenty going on. There's a Christmas night market at the surf park in southeast Mesa, a brand-new cowboy Christmas fair in Queen Creek, free Santa visits from Chandler to Apache Junction, and the final weekend of Gilbert's Riparian After Dark.";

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
    heading: 'Friday, Dec. 18',
    events: [
      {
        name: 'Christmas Neon Moon Market and Surf with Santa',
        when: 'Fri. Dec. 18, market opens 5 p.m. (Revel Surf lists it until 10 p.m.; Visit Mesa lists 9 p.m.). Santa surf contest at 7 p.m.',
        where: 'Revel Surf, 4503 S. Power Rd., Mesa',
        cost: 'Free boardwalk market and free parking. A Beach Pass is required to enter the park itself, including ice skating and the fire pits.',
        description:
          "Revel Surf's night market gets a Christmas makeover, with local vendors on the boardwalk, free photos with Santa, and surfers riding the wave in their holiday best for the 7 p.m. contest. It's in southeast Mesa, off Power Road.",
        url: 'https://revelsurf.com/events.html',
        startDate: at('2026-12-18', '17:00'),
        endDate: at('2026-12-18', '22:00'),
        locationName: 'Revel Surf',
        streetAddress: '4503 S. Power Rd.',
        locality: 'Mesa',
        free: true,
      },
      {
        name: 'Jingle Paws with Santa Claus',
        when: 'Fri. Dec. 18, 5:30 to 7 p.m.',
        where: 'Chandler Senior Center, 202 E. Boston St., Chandler',
        cost: 'Free',
        description:
          "Bring your dog for a photo with Santa. You'll also find local pet-service vendors, holiday carols, and a treat for your pup.",
        url: 'https://www.chandleraz.gov/events/jingle-paws-santa-claus',
        startDate: at('2026-12-18', '17:30'),
        endDate: at('2026-12-18', '19:00'),
        locationName: 'Chandler Senior Center',
        streetAddress: '202 E. Boston St.',
        locality: 'Chandler',
        free: true,
      },
      {
        name: 'Queen Creek Feastival',
        when: 'Fri. Dec. 18, 5:30 to 9 p.m.',
        where: 'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department, Queen Creek',
        cost: 'No entry fee listed. You pay for your own food, and trucks take cash and cards.',
        description: "Queen Creek's weekly Friday food truck night, with enough options to keep the whole family happy.",
        url: 'https://visitqueencreekaz.com/events-calendar/queen-creek-feastival/?occurrence=2026-12-18',
        startDate: at('2026-12-18', '17:30'),
        endDate: at('2026-12-18', '21:00'),
        locationName: 'Ellsworth Loop Rd. and Aldecoa Dr.',
        streetAddress: 'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department',
        locality: 'Queen Creek',
      },
    ],
  },
  {
    heading: 'Saturday, Dec. 19',
    events: [
      {
        name: "Santa's House in Downtown Chandler",
        when: 'Sat. Dec. 19, 9 a.m. to 1 p.m.',
        where: 'Dr. A.J. Chandler Park, 3 S. Arizona Ave., Chandler',
        cost: 'Free photos',
        description: 'Visit Santa next to the famous Tumbleweed Tree for a free photo and a chance to share holiday wishes.',
        url: 'https://www.chandleraz.gov/events/santas-house',
        startDate: at('2026-12-19', '09:00'),
        endDate: at('2026-12-19', '13:00'),
        locationName: 'Dr. A.J. Chandler Park',
        streetAddress: '3 S. Arizona Ave.',
        locality: 'Chandler',
        free: true,
      },
      {
        name: 'Santa Stories at the Apache Junction Library',
        when: 'Sat. Dec. 19, 10 a.m. to noon',
        where: 'Opal Room, Apache Junction Public Library, 1177 N. Idaho Rd., Apache Junction',
        cost: 'Free. No booking needed.',
        description: "The library's annual holiday puppet show, then Santa reads a story and stays to visit with the kids.",
        url: 'https://pinal.events.mylibrary.digital/event?id=433570',
        startDate: at('2026-12-19', '10:00'),
        endDate: at('2026-12-19', '12:00'),
        locationName: 'Apache Junction Public Library',
        streetAddress: '1177 N. Idaho Rd.',
        locality: 'Apache Junction',
        free: true,
      },
      {
        name: 'Queen Creek Cowboy Christmas & Trade Days',
        when: 'Sat. Dec. 19 and Sun. Dec. 20, 10 a.m. to 6 p.m.',
        where: 'Horseshoe Park & Equestrian Centre, 20464 E. Riggs Rd., Queen Creek',
        cost: 'Free admission and free parking',
        description:
          "A new western-themed holiday fair with a vendor market, Santa photos (limited hours), food trucks, and a kids' zone with stick-horse barrel races, practice roping, and a petting zoo. There's also a trade area for used saddles, tack, trucks, and trailers.",
        url: 'https://visitqueencreekaz.com/events-calendar/queen-creek-cowboy-christmas/?occurrence=2026-12-19',
        startDate: at('2026-12-19', '10:00'),
        endDate: at('2026-12-20', '18:00'),
        locationName: 'Horseshoe Park & Equestrian Centre',
        streetAddress: '20464 E. Riggs Rd.',
        locality: 'Queen Creek',
        free: true,
      },
      {
        name: 'Cirque Musica Holiday Wonderland',
        when: 'Sat. Dec. 19, 2 p.m. and 8 p.m.',
        where: 'Ikeda Theater, Mesa Arts Center, 1 E. Main St., Mesa',
        cost: 'From $51.50 (all-in pricing); VIP add-on available. Tickets required.',
        description:
          "Acrobats and aerialists perform to holiday music. It's an easy one to pair with the Merry Main Street lights in downtown Mesa.",
        url: 'https://www.mesaartscenter.com/show-details/cirque-musica-holiday-wonderland',
        startDate: at('2026-12-19', '14:00'),
        endDate: at('2026-12-19', '20:00'),
        locationName: 'Ikeda Theater, Mesa Arts Center',
        streetAddress: '1 E. Main St.',
        locality: 'Mesa',
        free: false,
        prices: ['51.50'],
      },
      {
        name: 'Winter at the Waterfront',
        when: 'Sat. Dec. 19, 6 to 9 p.m.',
        where: 'Scottsdale Waterfront, 7135 E. Camelback Rd., Scottsdale',
        cost: 'Free',
        description:
          'The last Winter at the Waterfront date on the Scottsdazzle calendar. Stroll the lit-up canal banks, take a photo by the 36-foot Scottsdazzle tree, and enjoy live music and warm drinks.',
        url: 'https://scottsdazzle.com/events/',
        startDate: at('2026-12-19', '18:00'),
        endDate: at('2026-12-19', '21:00'),
        locationName: 'Scottsdale Waterfront',
        streetAddress: '7135 E. Camelback Rd.',
        locality: 'Scottsdale',
        free: true,
      },
      {
        name: 'Nearby (Phoenix): ZooLights Drone Show Night',
        when: 'Sat. Dec. 19. ZooLights runs 5:30 to 10:30 p.m., with drone shows at 7 and 8:30 p.m.',
        where: 'Phoenix Zoo, 455 N. Galvin Pkwy., Phoenix',
        cost: '$35 general, $30 members, ages 2 and under free',
        description:
          "ZooLights is always a big holiday night out, and on Saturday the zoo adds a drone show with animal and holiday scenes. It's a short drive west of Tempe.",
        url: 'https://www.phoenixzoo.org/events/zoolights/',
        startDate: at('2026-12-19', '17:30'),
        endDate: at('2026-12-19', '22:30'),
        locationName: 'Phoenix Zoo',
        streetAddress: '455 N. Galvin Pkwy.',
        locality: 'Phoenix',
        free: false,
        prices: ['35', '30'],
      },
    ],
  },
  {
    heading: 'Sunday, Dec. 20',
    events: [
      {
        name: 'Santa Paws: Pet Photos with Santa',
        when: 'Sun. Dec. 20, noon to 4 p.m.',
        where: 'Plaza at Mesa City Center, Mesa',
        cost: 'Free',
        description:
          "The last Santa Paws date on the Merry Main Street schedule. Pets are welcome at this one Merry Main Street activity, and it's held in a different spot from the regular Santa visits.",
        url: 'https://www.visitmesa.com/events/annual-events/merry-main-street/',
        startDate: at('2026-12-20', '12:00'),
        endDate: at('2026-12-20', '16:00'),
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
        name: 'Riparian After Dark (final weekend)',
        when: 'Nightly through Tue. Dec. 22, 5:30 to 9 p.m. (last ticket slot 8:30 p.m.)',
        where: 'Riparian Preserve at Water Ranch, 2757 E. Guadalupe Rd., Gilbert',
        cost: '$5 online plus fees (online sales close at 4:30 p.m. each day), or $10 at the gate (card only). Kids 3 and under free. Tickets required for everyone.',
        description:
          "A 1.5-mile walk through the preserve's trails, lit up with thousands of holiday lights, with warm drinks every night and snacks on weekends. The preserve lot closes at 4 p.m., so park at Southeast Regional Library.",
        url: 'https://www.gilbertaz.gov/departments/parks-and-recreation/special-events-and-permits/riparian-after-dark',
        startDate: at('2026-12-18', '17:30'),
        endDate: at('2026-12-22', '21:00'),
        locationName: 'Riparian Preserve at Water Ranch',
        streetAddress: '2757 E. Guadalupe Rd.',
        locality: 'Gilbert',
        free: false,
        prices: ['5', '10'],
      },
      {
        name: 'Vertuccio Farms Christmas Fest',
        when: 'Nightly through Dec. 23. Gates open 5:30 p.m. and close at 10 p.m. Fri. and Sat., 9:30 p.m. Sun. Santa photos run Dec. 18 to 23.',
        where: 'Vertuccio Farms, southeast Mesa (see organizer site for directions)',
        cost: '$15 per person; $3 off with military or first responder ID, $2 off for seniors, $2 off with a food bank donation',
        description: 'A walk-through winter wonderland on a working farm in southeast Mesa, with lights, Santa, and family activities.',
        url: 'https://vertucciofarms.com/events/vertuccio-farms-christmas-fest/',
        startDate: at('2026-12-18', '17:30'),
        endDate: at('2026-12-23', '22:00'),
        locationName: 'Vertuccio Farms',
        locality: 'Mesa',
        free: false,
        prices: ['15'],
      },
    ],
  },
];

/** This weekend's guide does not include the farmers markets. */
export const farmersMarkets: FarmersMarket[] = [];

export const homepageHighlights: HomepageHighlight[] = [
  {
    name: 'Christmas Neon Moon Market and Surf with Santa',
    lines: ['Revel Surf, Mesa. Fri. Dec. 18.'],
  },
  {
    name: 'Riparian After Dark (final weekend)',
    lines: ['Riparian Preserve at Water Ranch, Gilbert. Nightly through Tue. Dec. 22.'],
  },
  {
    name: 'Queen Creek Cowboy Christmas & Trade Days',
    lines: ['Horseshoe Park & Equestrian Centre, Queen Creek. Sat. Dec. 19 and Sun. Dec. 20.'],
  },
];

/** True until Monday, Dec. 21, 2026 at 6:00 AM America/Phoenix. */
export function weekendGuideIsCurrent(now: Date | string = new Date()): boolean {
  const expires = Date.parse(weekendGuideExpiresAt);
  const instant =
    now instanceof Date
      ? now.getTime()
      : Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(now) ? `${now}T12:00:00-07:00` : now);
  return instant < expires;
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

/** Event ItemList for the live guide. Null once the guide has ended, so the page emits no Event JSON-LD. */
export function weekendEventJsonLd(now: Date | string = new Date()): Record<string, unknown> | null {
  if (!weekendGuideIsCurrent(now)) return null;
  const items = weekendGroups.flatMap((group) => group.events.map(cardEventNode));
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
