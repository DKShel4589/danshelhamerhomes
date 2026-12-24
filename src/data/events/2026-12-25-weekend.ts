/**
 * East Valley weekend guide for Dec. 25 to 27, 2026.
 * Swap this module for the next weekend. The page and homepage feature import it.
 * The guide stays up through Monday, Dec. 28, 2026 at 6:00 AM America/Phoenix.
 */
export const weekendGuideExpiresAt = '2026-12-28T06:00:00-07:00';
export const weekendVerifiedLabel = 'Dec. 24, 2026';

export const weekendTitle = 'Things to Do in the East Valley This Weekend (December 25 to 27, 2026)';

export const weekendIntro =
  "It's Christmas weekend, and a lot of holiday events take the day off on Friday. Christmas at Schnepf Farms, the Winter Wonderland Ice Rink in downtown Mesa, the Desert Botanical Garden and the Railroad Park holiday lights are all closed on Christmas Day. The weekend still has plenty to offer, though: a free food truck night in Queen Creek on Christmas evening, pick-your-own citrus in Gilbert, a free Cactus Bowl block party in Tempe, and the last nights of several holiday light displays.";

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
    heading: 'Friday, Dec. 25 (Christmas Day)',
    events: [
      {
        name: 'Queen Creek Feastival',
        when: 'Fri. Dec. 25, 5:30 to 9 p.m.',
        where: 'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department, Queen Creek',
        cost: 'Free entry. You pay for your own food, and trucks take cash and cards.',
        description:
          "Queen Creek's Friday night food truck gathering. If your family is looking for an easy dinner out on Christmas evening, this is one of the few public events on the calendar that day.",
        url: 'https://visitqueencreekaz.com/events-calendar/queen-creek-feastival/?occurrence=2026-12-25',
        startDate: at('2026-12-25', '17:30'),
        endDate: at('2026-12-25', '21:00'),
        locationName: 'Ellsworth Loop Rd. and Aldecoa Dr.',
        streetAddress: 'Ellsworth Loop Rd. and Aldecoa Dr., between QT and the Queen Creek Fire Department',
        locality: 'Queen Creek',
      },
      {
        name: 'Ho Holidays Roller Rink at Hotel Valley Ho',
        when: 'Fri. Dec. 25, noon to 4 p.m. and 4:30 to 9 p.m. (same sessions daily Dec. 21 to 27)',
        where: 'Hotel Valley Ho, 6850 E. Main St., Scottsdale',
        cost: '$25, including skate rental. Hotel guests and children 5 and under skate free.',
        description:
          "A retro outdoor roller rink in Old Town Scottsdale, with fire pits, lawn games, cookie decorating and a letters-to-Santa station. It's open on Christmas Day, which makes it a good pick for families with restless kids after presents.",
        url: 'https://hotelvalleyho.com/ho-holidays/',
        startDate: at('2026-12-25', '12:00'),
        endDate: at('2026-12-27', '21:00'),
        locationName: 'Hotel Valley Ho',
        streetAddress: '6850 E. Main St.',
        locality: 'Scottsdale',
        free: false,
        prices: ['25'],
      },
      {
        name: 'Mesa Temple Christmas Lights',
        when: 'Nightly through Wed. Dec. 30, 5 to 10 p.m., including Christmas Day',
        where: 'Mesa Arizona Temple grounds, 101 S. LeSueur, Mesa',
        cost: 'Free admission and parking',
        description:
          "Hundreds of thousands of lights across the temple gardens, plus the International Nativity Exhibit at the Visitors' Center across the street (455 E. Main St.). It's a quiet, free way to spend a Christmas evening, and it's close to downtown Mesa.",
        url: 'https://mesatemple.org/christmas/',
        startDate: at('2026-12-25', '17:00'),
        endDate: at('2026-12-30', '22:00'),
        locationName: 'Mesa Arizona Temple grounds',
        streetAddress: '101 S. LeSueur',
        locality: 'Mesa',
        free: true,
      },
    ],
  },
  {
    heading: 'Saturday, Dec. 26',
    events: [
      {
        name: 'Citrus U-Pick and Mini Market at Agritopia Farm',
        when: 'Sat. Dec. 26, 9 a.m. to noon',
        where: 'Agritopia Farm, 3000 E. Ray Rd., Gilbert',
        cost: 'Free to enter. Citrus is $2.50 per pound, and you only pay for what you pick.',
        description:
          "One of the few times you can walk the farm's citrus orchard and pick your own fruit, with nine varieties available. There's also a farm booth with produce and a mini market of local vendors.",
        url: 'https://www.agritopiafarm.com/events/citrus-u-pick-and-mini-market',
        startDate: at('2026-12-26', '09:00'),
        endDate: at('2026-12-26', '12:00'),
        locationName: 'Agritopia Farm',
        streetAddress: '3000 E. Ray Rd.',
        locality: 'Gilbert',
        prices: ['2.50'],
      },
      {
        name: 'Eastmark Farmers Market',
        when: 'Sat. Dec. 26, 8 a.m. to noon',
        where: 'Eastmark Great Park, 5100 S. Eastmark Pkwy., Mesa',
        cost: 'Not stated on the Visit Mesa listing',
        description:
          'A food-focused Saturday market in the Eastmark Great Park, with local farmers and food artisans. Dogs are welcome. Visit Mesa lists Dec. 26 among its upcoming dates.',
        url: 'https://www.visitmesa.com/events/eastmark-farmers-market/',
        startDate: at('2026-12-26', '08:00'),
        endDate: at('2026-12-26', '12:00'),
        locationName: 'Eastmark Great Park',
        streetAddress: '5100 S. Eastmark Pkwy.',
        locality: 'Mesa',
      },
      {
        name: 'Cactus Bowl Block Party',
        when: 'Sat. Dec. 26, 12:30 to 4:30 p.m. Churro-eating contest at about 3:30 p.m.',
        where: '5th Street and Mill Avenue, downtown Tempe',
        cost: 'Free',
        description:
          "A free pregame fan festival ahead of the Cactus Bowl, with food trucks, college marching bands, team pep rallies (UCF at 1:15 p.m., Minnesota at 1:45 p.m.) and live music. The highlight is Major League Eating's first-ever churro-eating contest. Expect road closures on Mill Avenue and 5th Street.",
        url: 'https://www.fiestasportsfoundation.org/story.aspx?filename=untitled-story&file_date=12-17-2026',
        startDate: at('2026-12-26', '12:30'),
        endDate: at('2026-12-26', '16:30'),
        locationName: '5th Street and Mill Avenue',
        streetAddress: '5th Street and Mill Avenue',
        locality: 'Tempe',
        free: true,
      },
      {
        name: 'Cactus Bowl: Minnesota vs. UCF',
        when: 'Sat. Dec. 26, kickoff 5:30 p.m.',
        where: 'Mountain America Stadium, Arizona State University, Tempe',
        cost: 'Ticketed. Tickets at cactusbowl.com/tickets or (480) 350-0911.',
        description:
          "College football's Big Ten vs. Big 12 bowl game returns to the ASU campus, with Minnesota facing UCF. Pair it with the free block party downtown earlier in the afternoon.",
        url: 'https://www.fiestasportsfoundation.org/story.aspx?filename=minnesota-and-ucf-selected-to-play-in-2026-cactus-bowl-on-december-26-at-5-30-pm-mst&file_date=12-6-2026',
        startDate: at('2026-12-26', '17:30'),
        endDate: at('2026-12-26', '17:30'),
        locationName: 'Mountain America Stadium, Arizona State University',
        locality: 'Tempe',
        free: false,
      },
      {
        name: 'Holiday Lights at McCormick-Stillman Railroad Park',
        when: 'Sat. Dec. 26 through Wed. Dec. 30, 5:30 to 9:30 p.m. (no Holiday Lights on Dec. 24 or 25)',
        where: 'McCormick-Stillman Railroad Park, 7301 E. Indian Bend Rd., Scottsdale',
        cost: '$15 per person ages 3 and older, including train and carousel rides. Children 2 and under free. Members get $5 off.',
        description:
          'The park turns into a lighted winter wonderland, and your wristband covers a ride on the Paradise and Pacific Railroad through the displays. Tickets must be bought in advance, and the event sells out every year.',
        url: 'https://www.therailroadpark.com/holiday-lights',
        startDate: at('2026-12-26', '17:30'),
        endDate: at('2026-12-30', '21:30'),
        locationName: 'McCormick-Stillman Railroad Park',
        streetAddress: '7301 E. Indian Bend Rd.',
        locality: 'Scottsdale',
        free: false,
        prices: ['15'],
      },
      {
        name: 'Christmas at Schnepf Farms (final weekend)',
        when: 'Sat. Dec. 26 and Sun. Dec. 27, 5 to 10 p.m. (twilight admission 7:30 to 10 p.m.). Closed Christmas Day. Sunday is the last night of the season.',
        where: 'Schnepf Farms, 24810 S. Rittenhouse Rd., Queen Creek',
        cost: '$19.95 to $27.95 per person, depending on date and time. Ages 2 and under free.',
        description:
          "A light train ride, ice skating, hayrides to see Santa's reindeer, glow-in-the-dark mini golf and bonfire s'mores on a working farm. This is your last chance this season.",
        url: 'https://www.schnepfchristmas.com/',
        startDate: at('2026-12-26', '17:00'),
        endDate: at('2026-12-27', '22:00'),
        locationName: 'Schnepf Farms',
        streetAddress: '24810 S. Rittenhouse Rd.',
        locality: 'Queen Creek',
        free: false,
        prices: ['19.95', '27.95'],
      },
    ],
  },
  {
    heading: 'Sunday, Dec. 27',
    events: [
      {
        name: 'Tempe City Hall Farmers Market',
        when: 'Sun. Dec. 27, 9 a.m. to 1 p.m.',
        where: 'Tempe City Hall, Tempe',
        cost: 'Not stated',
        description:
          'A Sunday market with small-business vendors selling produce, baked goods, ready-to-eat foods and handmade items.',
        url: 'https://www.downtowntempe.com/do/tempe-city-hall-farmers-market',
        startDate: at('2026-12-27', '09:00'),
        endDate: at('2026-12-27', '13:00'),
        locationName: 'Tempe City Hall',
        locality: 'Tempe',
      },
    ],
  },
  {
    heading: 'Also open this weekend',
    events: [
      {
        name: 'Winter Wonderland Ice Rink',
        when: 'Sat. Dec. 26 and Sun. Dec. 27, noon to 10 p.m. Closed Christmas Day.',
        where: 'Plaza at Mesa City Center, 56 E. Main St., Mesa',
        cost: '$11 per one-hour session, including skate rental',
        description:
          'Real ice under the Arizona sky in downtown Mesa. Buy tickets online in advance; a limited number of walk-up spots are available.',
        url: 'https://merrymainst.com/icerink',
        startDate: at('2026-12-26', '12:00'),
        endDate: at('2026-12-27', '22:00'),
        locationName: 'Plaza at Mesa City Center',
        streetAddress: '56 E. Main St.',
        locality: 'Mesa',
        free: false,
        prices: ['11'],
      },
      {
        name: 'Nearby (Phoenix): Las Noches de las Luminarias',
        when: 'Sat. Dec. 26 through Thu. Dec. 31, 5 to 9:30 p.m. (No Luminaria on Dec. 24; the garden is closed Dec. 25.)',
        where: 'Desert Botanical Garden, 1201 N. Galvin Pkwy., Phoenix',
        cost: '$39.95 to $44.95 adults, $18.95 children 2 to 17. Timed tickets required.',
        description:
          'Thousands of luminarias and light installations along the garden paths, with live music. A community LEGO building experience runs Dec. 26 to Jan. 3.',
        url: 'https://dbg.org/events/las-noches-de-las-luminarias/',
        startDate: at('2026-12-26', '17:00'),
        endDate: at('2026-12-31', '21:30'),
        locationName: 'Desert Botanical Garden',
        streetAddress: '1201 N. Galvin Pkwy.',
        locality: 'Phoenix',
        free: false,
        prices: ['39.95', '44.95', '18.95'],
      },
    ],
  },
];

/** This weekend's guide lists the farmers markets with the day groups. */
export const farmersMarkets: FarmersMarket[] = [];

export const homepageHighlights: HomepageHighlight[] = [
  {
    name: 'Christmas at Schnepf Farms (final weekend)',
    lines: [
      'Schnepf Farms, Queen Creek. Sat. Dec. 26 and Sun. Dec. 27, 5 to 10 p.m.',
      '$19.95 to $27.95 per person. Ages 2 and under free.',
    ],
  },
  {
    name: 'Mesa Temple Christmas Lights',
    lines: [
      'Mesa Arizona Temple grounds, Mesa. Nightly through Wed. Dec. 30, 5 to 10 p.m., including Christmas Day.',
      'Free admission and parking.',
    ],
  },
  {
    name: 'Cactus Bowl Block Party',
    lines: ['5th Street and Mill Avenue, Tempe. Sat. Dec. 26, 12:30 to 4:30 p.m.', 'Free.'],
  },
];

/** True until Monday, Dec. 28, 2026 at 6:00 AM America/Phoenix. */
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
