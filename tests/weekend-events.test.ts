import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  farmersMarkets,
  homepageHighlights,
  weekendEventJsonLd,
  weekendGroups,
  weekendGuideIsCurrent,
  weekendTitle,
} from '../src/data/events/2026-12-25-weekend.ts';

const dash = /[\u2013\u2014]/;

function stringsIn(value: unknown, found: string[] = []): string[] {
  if (typeof value === 'string') found.push(value);
  else if (Array.isArray(value)) value.forEach((item) => stringsIn(item, found));
  else if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => stringsIn(item, found));
  }
  return found;
}

function walk(value: unknown, visit: (node: Record<string, unknown>) => void): void {
  if (Array.isArray(value)) value.forEach((item) => walk(item, visit));
  else if (value && typeof value === 'object') {
    visit(value as Record<string, unknown>);
    Object.values(value).forEach((item) => walk(item, visit));
  }
}

test('the guide stays up until Monday Dec. 28 at 6:00 AM Phoenix time', () => {
  assert.equal(weekendGuideIsCurrent('2026-12-25'), true);
  assert.equal(weekendGuideIsCurrent('2026-12-27'), true);
  assert.equal(weekendGuideIsCurrent('2026-12-28T05:59:00-07:00'), true);
  assert.equal(weekendGuideIsCurrent('2026-12-28T06:00:00-07:00'), false);
  assert.equal(weekendEventJsonLd('2026-12-27') !== null, true);
  assert.equal(weekendEventJsonLd('2026-12-28T06:00:00-07:00'), null);
});

test('homepage feature is three text cards', () => {
  assert.equal(homepageHighlights.length, 3);
  assert.equal(homepageHighlights[0]?.name, 'Christmas at Schnepf Farms (final weekend)');
  assert.equal(homepageHighlights[1]?.name, 'Mesa Temple Christmas Lights');
  assert.equal(homepageHighlights[2]?.name, 'Cactus Bowl Block Party');
});

test('event JSON-LD parses and matches only the visible events', () => {
  const raw = JSON.stringify(weekendEventJsonLd('2026-12-25'));
  const data = JSON.parse(raw) as {
    '@type': string;
    name: string;
    itemListElement: { item: Record<string, unknown> }[];
  };
  assert.equal(data['@type'], 'ItemList');
  assert.equal(data.name, weekendTitle);
  const events = data.itemListElement.map((entry) => entry.item);
  const cardCount = weekendGroups.reduce((sum, group) => sum + group.events.length, 0);
  assert.equal(events.length, cardCount + farmersMarkets.length);
  assert.equal(events.length, 12);
  assert.deepEqual(
    weekendGroups.map((group) => group.heading),
    ['Friday, Dec. 25 (Christmas Day)', 'Saturday, Dec. 26', 'Sunday, Dec. 27', 'Also open this weekend'],
  );

  for (const event of events) {
    assert.equal(event['@type'], 'Event');
    assert.equal(typeof event.name, 'string');
    assert.match(String(event.startDate), /T\d{2}:\d{2}:\d{2}-07:00$/);
    assert.match(String(event.endDate), /T\d{2}:\d{2}:\d{2}-07:00$/);
    assert.equal(typeof event.url, 'string');
    const location = event.location as { '@type': string; name: string };
    assert.equal(location['@type'], 'Place');
    assert.equal(typeof location.name, 'string');
  }

  const forbidden = new Set(['performer', 'organizer', 'image', 'description', 'eventStatus']);
  walk(data, (node) => {
    for (const key of Object.keys(node)) {
      assert.equal(forbidden.has(key), false, `unexpected field ${key}`);
    }
  });

  const byName = new Map(events.map((event) => [event.name, event]));
  const temple = byName.get('Mesa Temple Christmas Lights');
  assert.equal(temple?.isAccessibleForFree, true);
  assert.equal(temple?.offers, undefined);
  const schnepf = byName.get('Christmas at Schnepf Farms (final weekend)');
  assert.equal(schnepf?.isAccessibleForFree, false);
  assert.equal(Array.isArray(schnepf?.offers), true);
  const party = byName.get('Cactus Bowl Block Party');
  assert.equal(party?.isAccessibleForFree, true);

  const dashed = stringsIn(data).filter((value) => dash.test(value));
  assert.deepEqual(dashed, []);
});

test('weekend copy files have no em or en dashes', () => {
  const files = [
    new URL('../src/data/events/2026-12-25-weekend.ts', import.meta.url),
    new URL('../src/pages/events/this-weekend.astro', import.meta.url),
    new URL('../src/components/ThisWeekend.astro', import.meta.url),
  ];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    assert.equal(dash.test(text), false, file.pathname);
  }
});
