import type { CommunityEvent } from './types';

/** Calendar date in America/Phoenix, YYYY-MM-DD. */
export function phoenixDateString(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Phoenix',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** Keep an event when it has no end date, or when that end date is not before the build date. */
export function eventIsCurrent(event: CommunityEvent, today = phoenixDateString()): boolean {
  if (!event.endDate) return true;
  return event.endDate.slice(0, 10) >= today;
}

export function currentEvents(events: CommunityEvent[] | undefined, today = phoenixDateString()): CommunityEvent[] {
  return (events ?? []).filter((event) => eventIsCurrent(event, today));
}
