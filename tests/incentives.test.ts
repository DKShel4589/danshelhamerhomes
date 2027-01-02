import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  offerIsCurrent,
  partitionOffers,
  type IncentiveFile,
} from '../src/data/incentives/offers.ts';

const data = JSON.parse(
  readFileSync(new URL('../src/data/incentives/builder-incentives.json', import.meta.url), 'utf8'),
) as IncentiveFile;

const endingJan3 = [
  'lennar-eoys-2027-01',
  'meritage-2027-01',
  'toll-2027-01',
  'toll-beacon-lock-2027-01',
  'toll-beacon-credit-2027-01',
];

function activeIds(today: string): string[] {
  return partitionOffers(data.items, today).current.map((offer) => offer.id);
}

function glanceIds(today: string): string[] {
  return partitionOffers(data.items, today).current.map((offer) => offer.id);
}

test('January 2027 data is dated December 31, 2026', () => {
  assert.equal(data.as_of, '2026-12-31');
  assert.equal(data.month_label, 'January 2027');
  assert.equal(data.published, '2027-01-02');
  assert.equal(data.items.length, 24);
  assert.equal(data.items.every((offer) => offer.last_verified === '2026-12-31'), true);
  assert.equal(data.items.some((offer) => offer.id.includes('woodside')), false);
  assert.equal(data.items.some((offer) => offer.builder.includes('Ashton')), false);
  assert.equal(data.items.some((offer) => offer.builder.includes('Risewell')), false);
});

test('offers ending January 3, 2027 stay active through that Phoenix date', () => {
  const ids = activeIds('2027-01-03');
  for (const id of endingJan3) {
    assert.equal(ids.includes(id), true, id);
    const offer = data.items.find((item) => item.id === id);
    assert.equal(offerIsCurrent(offer!, '2027-01-03'), true);
  }
});

test('offers ending January 3, 2027 are absent from every active table on January 4', () => {
  const ids = activeIds('2027-01-04');
  const glance = glanceIds('2027-01-04');
  for (const id of endingJan3) {
    assert.equal(ids.includes(id), false, id);
    assert.equal(glance.includes(id), false, id);
  }
  const expired = partitionOffers(data.items, '2027-01-04').expired.map((offer) => offer.id);
  for (const id of endingJan3) assert.equal(expired.includes(id), true, id);
});

test('built page marks January 3 offers so the browser can expire them', () => {
  const html = readFileSync(
    new URL('../dist/new-construction/phoenix-builder-incentives/index.html', import.meta.url),
    'utf8',
  );
  assert.equal(html.includes('America/Phoenix'), true);
  for (const id of endingJan3) {
    assert.equal(html.includes(`data-offer="${id}"`), true, id);
    assert.equal(html.includes(`data-offer="${id}" data-offer-end="2027-01-03"`), true, id);
  }
  assert.equal(html.includes('December 27, 2026') && html.includes('data-glance-table'), true);
  const glance = html.split('data-glance-table="fixed"')[1].split('data-glance-table="arm"')[0];
  assert.equal(glance.includes('Woodside'), false);
  assert.equal(glance.includes('4.50%'), false);
  assert.equal(glance.includes('lennar-eoys-2027-01'), true);
});

test('no active January offer ends on or before December 31, 2026', () => {
  const { current } = partitionOffers(data.items, '2027-01-02');
  assert.equal(current.length, 24);
  for (const offer of current) {
    if (offer.end_date) assert.equal(offer.end_date >= '2027-01-02', true, offer.id);
  }
});
