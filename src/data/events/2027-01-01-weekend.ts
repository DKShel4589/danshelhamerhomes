/**
 * East Valley weekend guide for Jan. 1 to 3, 2027.
 * Swap this module for the next weekend. The page and homepage feature import it.
 * The guide stays up through Monday, Jan. 4, 2027 at 6:00 AM America/Phoenix.
 */
export const weekendGuideExpiresAt = '2027-01-04T06:00:00-07:00';
export const weekendVerifiedLabel = 'Dec. 31, 2026';

export const weekendTitle = 'Things to Do in the East Valley This Weekend (January 1 to 3, 2027)';

export const weekendIntro =
  "It's New Year's weekend. Friday is New Year's Day, and a few holiday traditions are in their last nights, including the Winter Wonderland Ice Rink's holiday hours and the Ho Holidays roller rink in Scottsdale. The weekend also has a free food truck night in Queen Creek, a free outdoor movie in downtown Mesa, Saturday markets, Gilbert's Polar Plunge, and a free concert in Apache Junction.";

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
    heading: "Friday, Jan. 1 (New Year's Day)",
    events: [
      {
        name: 'Queen Creek Feastival',
        when: 'Fri. Jan. 1, 5:30 to 9 p.m.',
        where:
          'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department, 22300 S. Summers Pl., Queen Creek',
        cost: 'Free entry. Trucks accept cash and cards.',
        description:
          "Queen Creek's Friday night food truck gathering. It is an easy dinner plan for New Year's Day, and the town's event page lists the Jan. 1 date.",
        url: 'https://visitqueencreekaz.com/events-calendar/queen-creek-feastival/?occurrence=2027-01-01',
        startDate: at('2027-01-01', '17:30'),
        endDate: at('2027-01-01', '21:00'),
        locationName: 'Ellsworth Loop Rd. and Aldecoa Dr.',
        streetAddress: '22300 S. Summers Pl.',
        locality: 'Queen Creek',
        free: true,
      },
      {
        name: 'Holiday Movies at the Plaza',
        when: 'Fri. Jan. 1, starts at 6 p.m.',
        where: 'Plaza at Mesa City Center, downtown Mesa',
        cost: 'Free',
        description:
          'A free outdoor movie night in downtown Mesa. Visit Mesa lists free outdoor movies on Fridays through Jan. 8, except Christmas Day. The movie title for Jan. 1 was not listed on the page checked.',
        url: 'https://www.visitmesa.com/events/annual-events/merry-main-street/',
        startDate: at('2027-01-01', '18:00'),
        endDate: at('2027-01-01', '18:00'),
        locationName: 'Plaza at Mesa City Center',
        locality: 'Mesa',
        free: true,
      },
      {
        name: 'Nearby (Phoenix): First Friday on Roosevelt Row',
        when: 'Fri. Jan. 1, 6 to 10 p.m.',
        where: 'Roosevelt Row, Downtown Phoenix',
        cost: 'Free',
        description:
          "Downtown Phoenix's monthly art walk, with vendor markets, live music and local artists. This one falls on New Year's Day. It is outside the East Valley, so it is labeled as nearby.",
        url: 'https://dtphx.org/do/first-fridays-phoenix',
        startDate: at('2027-01-01', '18:00'),
        endDate: at('2027-01-01', '22:00'),
        locationName: 'Roosevelt Row',
        locality: 'Phoenix',
        free: true,
      },
    ],
  },
  {
    heading: 'Saturday, Jan. 2',
    events: [
      {
        name: 'Eastmark Farmers Market',
        when: 'Sat. Jan. 2, 8 a.m. to noon',
        where: 'Eastmark Great Park, 5100 S. Eastmark Pkwy., Mesa',
        cost: 'Not stated on the Visit Mesa listing',
        description:
          'A food-focused Saturday market in Eastmark, with local farmers and food artisans. Dogs are welcome. Visit Mesa lists Saturday, January 2 among the upcoming dates.',
        url: 'https://www.visitmesa.com/events/eastmark-farmers-market/',
        startDate: at('2027-01-02', '08:00'),
        endDate: at('2027-01-02', '12:00'),
        locationName: 'Eastmark Great Park',
        streetAddress: '5100 S. Eastmark Pkwy.',
        locality: 'Mesa',
      },
      {
        name: "Gilbert's Polar Plunge",
        when: 'Sat. Jan. 2, 9 to 10:30 a.m.',
        where: 'Williams Field Pool, 1900 S. Higley Rd., Gilbert',
        cost: '$5 registration. All attendees, including parents, guardians and spectators, must register. 27 openings were listed when checked.',
        description:
          'A New Year tradition at Williams Field Pool. Registered participants who take the plunge receive a t-shirt and sticker, and registration fees go to the Aquatics Scholarship Fund. Pancakes, hot chocolate, crafts and games are for registered attendees with a wristband.',
        url: 'https://www.gilbertaz.gov/Home/Components/Calendar/Event/15763/19',
        startDate: at('2027-01-02', '09:00'),
        endDate: at('2027-01-02', '10:30'),
        locationName: 'Williams Field Pool',
        streetAddress: '1900 S. Higley Rd.',
        locality: 'Gilbert',
        free: false,
        prices: ['5'],
      },
      {
        name: "Jack Frost's Food Truck Forest",
        when: 'Sat. Jan. 2, 5 to 9:30 p.m.',
        where: 'Pioneer Park, downtown Mesa',
        cost: 'Free entry. You pay for food.',
        description:
          'Food trucks at Pioneer Park as part of Merry Main Street. Visit Mesa lists Saturday, Jan. 2 and Saturday, Jan. 9, after the earlier Wednesday, Friday and Saturday run ended Dec. 23.',
        url: 'https://www.visitmesa.com/events/annual-events/merry-main-street/',
        startDate: at('2027-01-02', '17:00'),
        endDate: at('2027-01-02', '21:30'),
        locationName: 'Pioneer Park',
        locality: 'Mesa',
        free: true,
      },
      {
        name: 'Concert in the Park: Exit 40',
        when: 'Sat. Jan. 2, 5:30 to 7 p.m.',
        where: 'Flatiron Community Park, 100 N. Apache Trail, Apache Junction',
        cost: 'Free',
        description:
          "A free outdoor concert from the local band Exit 40, part of Apache Junction's Concerts in the Park series. Bring a blanket or lawn chair.",
        url: 'https://www.apachejunctionaz.gov/Calendar.aspx?EID=2594',
        startDate: at('2027-01-02', '17:30'),
        endDate: at('2027-01-02', '19:00'),
        locationName: 'Flatiron Community Park',
        streetAddress: '100 N. Apache Trail',
        locality: 'Apache Junction',
        free: true,
      },
      {
        name: "Nearby (Phoenix): Phoenix Children's Fiesta Bowl Parade",
        when: 'Sat. Jan. 2, starts at 10 a.m.',
        where: 'Central Phoenix, starting at N. Central Ave. and Montebello Ave. The route is 1.5 miles.',
        cost: 'Free for attendees. Complimentary grandstand seating is first come, first served.',
        description:
          'The 54th annual Fiesta Bowl Parade, with floats, marching bands and balloons. It is in Phoenix, not the East Valley, and it is one of the biggest public events of the weekend.',
        url: 'https://www.fiestasportsfoundation.org/sports/2019/10/22/fiesta-bowl-parade.aspx',
        startDate: at('2027-01-02', '10:00'),
        endDate: at('2027-01-02', '10:00'),
        locationName: 'Central Phoenix',
        streetAddress: 'N. Central Ave. and Montebello Ave.',
        locality: 'Phoenix',
        free: true,
      },
    ],
  },
  {
    heading: 'Sunday, Jan. 3',
    events: [
      {
        name: 'Tempe City Hall Farmers Market',
        when: 'Sun. Jan. 3, 9 a.m. to 1 p.m.',
        where: 'Tempe City Hall, Tempe',
        cost: 'Not stated',
        description:
          'A Sunday market with small-business vendors selling produce, baked goods, ready-to-eat foods and handmade items. Downtown Tempe lists Sunday, Jan. 3, 2027, 9 a.m. to 1 p.m.',
        url: 'https://www.downtowntempe.com/do/tempe-city-hall-farmers-market',
        startDate: at('2027-01-03', '09:00'),
        endDate: at('2027-01-03', '13:00'),
        locationName: 'Tempe City Hall',
        locality: 'Tempe',
      },
      {
        name: 'Farm to Mesa Market',
        when: 'Sun. Jan. 3, 9 a.m. to 1 p.m.',
        where: '104 E. 1st Ave., Mesa',
        cost: 'Not stated',
        description:
          'A weekly Sunday market with local produce, baked goods, coffee, arts and crafts, and plants. Dogs are welcome. Downtown Mesa lists it on Sundays from 9 a.m. to 1 p.m.',
        url: 'https://downtownmesa.com/go/farm-to-mesa-market',
        startDate: at('2027-01-03', '09:00'),
        endDate: at('2027-01-03', '13:00'),
        locationName: 'Farm to Mesa Market',
        streetAddress: '104 E. 1st Ave.',
        locality: 'Mesa',
      },
    ],
  },
  {
    heading: 'Also open this weekend',
    events: [
      {
        name: 'Winter Wonderland Ice Rink',
        when: 'Fri. Jan. 1 through Sun. Jan. 3, noon to 10 p.m. Holiday hours of noon to 10 p.m. run Dec. 20 through Jan. 3.',
        where: 'Plaza at Mesa City Center, Mesa',
        cost: '$11 per one-hour session, including skate rental. Tickets must be purchased online in advance.',
        description:
          'Real ice in downtown Mesa. Session start times from noon through the evening are listed on the rink page.',
        url: 'https://merrymainst.com/icerink',
        startDate: at('2027-01-01', '12:00'),
        endDate: at('2027-01-03', '22:00'),
        locationName: 'Plaza at Mesa City Center',
        locality: 'Mesa',
        free: false,
        prices: ['11'],
      },
      {
        name: 'Ho Holidays Roller Rink at Hotel Valley Ho',
        when: 'Fri. Jan. 1 through Sun. Jan. 3, noon to 4 p.m. and 4:30 to 9 p.m. From Dec. 28 through Jan. 3 the rink is open Tuesday through Sunday on that schedule. Sunday, Jan. 3 is the last day.',
        where: 'Hotel Valley Ho, 6850 E. Main St., Scottsdale',
        cost: '$25, including skate rental. Hotel guests and children 5 and under skate free.',
        description:
          'An outdoor holiday roller rink in Old Town Scottsdale, with fire pits, lawn games and cookie decorating. Substantial rain cancels a session.',
        url: 'https://hotelvalleyho.com/ho-holidays/',
        startDate: at('2027-01-01', '12:00'),
        endDate: at('2027-01-03', '21:00'),
        locationName: 'Hotel Valley Ho',
        streetAddress: '6850 E. Main St.',
        locality: 'Scottsdale',
        free: false,
        prices: ['25'],
      },
    ],
  },
];

/** This weekend's guide lists the farmers markets with the day groups. */
export const farmersMarkets: FarmersMarket[] = [];

export const homepageHighlights: HomepageHighlight[] = [
  {
    name: "Phoenix Children's Fiesta Bowl Parade",
    lines: ['Central Phoenix (nearby). Sat. Jan. 2, 10 a.m.', 'Free.'],
  },
  {
    name: "Gilbert's Polar Plunge",
    lines: [
      'Williams Field Pool, Gilbert. Sat. Jan. 2, 9 to 10:30 a.m.',
      '$5 registration required for all attendees.',
    ],
  },
  {
    name: 'Queen Creek Feastival',
    lines: ['Queen Creek. Fri. Jan. 1, 5:30 to 9 p.m.', 'Free entry.'],
  },
];

/** True until Monday, Jan. 4, 2027 at 6:00 AM America/Phoenix. */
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
