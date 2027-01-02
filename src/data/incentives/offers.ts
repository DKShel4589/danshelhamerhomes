import { phoenixDateString } from '../communities/events.ts';

/**
 * One builder offer. Rows render from builder-incentives.json.
 * end_date is the last day a buyer can act, in America/Phoenix, or null.
 */
export type BuilderOffer = {
  id: string;
  builder: string;
  group: string;
  communities: string;
  incentive: string;
  rate_type: string;
  temporary: boolean;
  apr: string;
  lender: string;
  deadline_text: string;
  end_date: string | null;
  source_urls: string[];
  notes: string;
  last_verified?: string;
  checked_text?: string;
  glance_builder?: string;
  glance_offer?: string;
  glance_apr?: string;
  contract_deadline?: string;
  closing_deadline?: string;
  source_labels?: string[];
};

export type IncentiveFile = {
  as_of: string;
  month_label: string;
  published?: string;
  items: BuilderOffer[];
};

/** Same build-time clock as community events: calendar date in America/Phoenix. */
export function incentiveToday(override?: string | null, now = new Date()): string {
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  return phoenixDateString(now);
}

/**
 * Keep a row when it has no end date, or when that end date is not before today.
 * Mirrors eventIsCurrent in src/data/communities/events.ts.
 */
export function offerIsCurrent(offer: Pick<BuilderOffer, 'end_date'>, today: string): boolean {
  if (!offer.end_date) return true;
  return offer.end_date.slice(0, 10) >= today;
}

/** end_date earlier than today (America/Phoenix) belongs in Expired offers. */
export function offerIsExpired(offer: Pick<BuilderOffer, 'end_date'>, today: string): boolean {
  return !offerIsCurrent(offer, today);
}

/** Sort by end_date ascending. Rows with no end date stay last. Equal dates keep file order. */
export function sortOffers<T extends Pick<BuilderOffer, 'end_date'>>(items: readonly T[]): T[] {
  return items.slice().sort((a, b) => {
    if (a.end_date === b.end_date) return 0;
    if (a.end_date == null) return 1;
    if (b.end_date == null) return -1;
    return a.end_date < b.end_date ? -1 : 1;
  });
}

export function partitionOffers<T extends Pick<BuilderOffer, 'end_date'>>(items: readonly T[], today: string): {
  current: T[];
  expired: T[];
} {
  const sorted = sortOffers(items);
  return {
    current: sorted.filter((offer) => offerIsCurrent(offer, today)),
    expired: sorted.filter((offer) => offerIsExpired(offer, today)),
  };
}

/** December 8, 2026. UTC calendar fields so the Phoenix date string does not shift. */
export function formatLongDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.slice(0, 10));
  if (!match) return iso;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export const UNDISCLOSED_END = 'Not disclosed on the builder page';

export function glanceEndLabel(offer: Pick<BuilderOffer, 'end_date'>): string {
  return offer.end_date ? formatLongDate(offer.end_date) : UNDISCLOSED_END;
}

export function offerHeading(offer: Pick<BuilderOffer, 'builder' | 'temporary'>): string {
  if (!offer.temporary || offer.builder.includes('TEMPORARY')) return offer.builder;
  return `${offer.builder} (TEMPORARY buydown)`;
}

export function checkedLabel(offer: Pick<BuilderOffer, 'last_verified' | 'checked_text'>, asOf: string): string {
  if (offer.checked_text) return offer.checked_text;
  return formatLongDate(offer.last_verified ?? asOf);
}
