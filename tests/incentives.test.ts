import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  checkedLabel,
  formatLongDate,
  glanceEndLabel,
  offerHeading,
  partitionOffers,
  type BuilderOffer,
  type IncentiveFile,
} from '../src/data/incentives/offers.ts';

const data = JSON.parse(
  readFileSync(new URL('../src/data/incentives/builder-incentives.json', import.meta.url), 'utf8'),
) as IncentiveFile;

test('data file has 16 rows, a month label, and four temporary buydowns', () => {
  assert.equal(data.as_of, '2026-12-08');
  assert.equal(data.month_label, 'December 2026');
  assert.equal(data.items.length, 16);
  const temporary = data.items.filter((offer) => offer.temporary).map((offer) => offer.builder);
  assert.deepEqual(temporary, [
    'Richmond American Homes',
    'Richmond American Homes',
    'Fulton Homes',
    'Tri Pointe Homes',
  ]);
});

test('nothing is expired on December 8, 2026 and rows sort by end date', () => {
  const { current, expired } = partitionOffers(data.items, '2026-12-08');
  assert.equal(expired.length, 0);
  assert.equal(current.length, 16);
  assert.equal(current[0]?.id, 'lennar-eoys-2026-12');
  assert.equal(current.at(-1)?.id, 'shea-2026-12');
  assert.equal(glanceEndLabel(current.at(-1) as BuilderOffer), 'Not disclosed on the builder page');
  assert.equal(formatLongDate('2026-12-08'), 'December 8, 2026');
});

test('a test date of 2026-12-16 expires Lennar, three Richmond American rows, and Woodside', () => {
  const { current, expired } = partitionOffers(data.items, '2026-12-16');
  assert.deepEqual(
    expired.map((offer) => offer.id),
    [
      'lennar-eoys-2026-12',
      'richmond-321-2026-12',
      'richmond-10-2026-12',
      'richmond-fixed-2026-12',
      'woodside-2026-12',
    ],
  );
  assert.equal(current.length, 11);
  assert.equal(current.some((offer) => offer.builder === 'Lennar'), false);
  assert.equal(current.some((offer) => offer.builder === 'Woodside Homes'), false);
  assert.equal(current.filter((offer) => offer.builder === 'Richmond American Homes').length, 0);
  assert.equal(expired.filter((offer) => offer.temporary).map(offerHeading).every((heading) => heading.includes('TEMPORARY')), true);
});

test('checked label uses the file as-of date when a row has no last_verified', () => {
  assert.equal(checkedLabel(data.items[0] as BuilderOffer, data.as_of), 'December 8, 2026');
});
