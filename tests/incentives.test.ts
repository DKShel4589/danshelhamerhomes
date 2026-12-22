import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  checkedLabel,
  formatLongDate,
  offerHeading,
  partitionOffers,
  type BuilderOffer,
  type IncentiveFile,
} from '../src/data/incentives/offers.ts';

const data = JSON.parse(
  readFileSync(new URL('../src/data/incentives/builder-incentives.json', import.meta.url), 'utf8'),
) as IncentiveFile;

test('data file is dated December 22, 2026 and keeps expired rows for 30 days', () => {
  assert.equal(data.as_of, '2026-12-22');
  assert.equal(data.month_label, 'December 2026');
  assert.equal(data.items.length, 29);
  const temporary = data.items.filter((offer) => offer.temporary && (!offer.end_date || offer.end_date >= '2026-12-22'));
  assert.equal(temporary.length, 4);
  assert.equal(temporary.every((offer) => offerHeading(offer).includes('TEMPORARY')), true);
});

test('December 22 keeps current offers and expires the December windows', () => {
  const { current, expired } = partitionOffers(data.items, '2026-12-22');
  assert.deepEqual(
    expired.map((offer) => offer.id),
    [
      'lennar-eoys-2026-12',
      'richmond-321-2026-12',
      'richmond-10-2026-12',
      'richmond-fixed-2026-12',
      'woodside-2026-12',
      'mattamy-2026-12',
    ],
  );
  assert.equal(current.length, 23);
  assert.equal(current.some((offer) => offer.builder === 'Richmond American Homes'), false);
  assert.equal(current.some((offer) => offer.builder === 'Brookfield Residential'), false);
  assert.equal(current.some((offer) => offer.builder.includes('David Weekley')), false);
  assert.equal(current.some((offer) => offer.incentive.includes('4.999%')), false);
  assert.equal(current.some((offer) => offer.incentive.includes('5.375%')), false);
  assert.equal(current.some((offer) => offer.incentive.includes('5.49%')), false);
  assert.equal(formatLongDate('2026-12-22'), 'December 22, 2026');
});

test('checked label uses checked_text when a row has one', () => {
  const starlight = data.items.find((offer) => offer.id === 'starlight-2026-12b') as BuilderOffer;
  assert.equal(checkedLabel(starlight, data.as_of), 'December 17, 2026; unchanged in the December 22, 2026 daily check');
});
