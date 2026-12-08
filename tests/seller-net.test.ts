import assert from 'node:assert/strict';
import test from 'node:test';
import { formatMoney, parseMoney, parsePercent, sellerNet, sellerNetDefaults } from '../src/lib/seller-net.ts';

test('example defaults match the illustrated net of $312,000', () => {
  const result = sellerNet(sellerNetDefaults);
  assert.equal(result.commission, 27_500);
  assert.equal(result.net, 312_000);
  assert.equal(formatMoney(result.net), '$312,000');
});

test('a second price, payoff, and percent', () => {
  const result = sellerNet({
    salePrice: 400_000,
    mortgagePayoff: 180_000,
    commissionPercent: 6,
    concessions: 8_000,
    repairs: 1_000,
    closingCost: 4_000,
  });
  assert.equal(result.commission, 24_000);
  assert.equal(result.net, 183_000);
});

test('compensation rounds to the cent', () => {
  const result = sellerNet({
    salePrice: 333_333,
    mortgagePayoff: 0,
    commissionPercent: 3.33,
    concessions: 0,
    repairs: 0,
    closingCost: 0,
  });
  assert.equal(result.commission, 11_099.99);
  assert.equal(result.net, 322_233.01);
});

test('costs above the price produce a negative net', () => {
  const result = sellerNet({
    salePrice: 100_000,
    mortgagePayoff: 120_000,
    commissionPercent: 5,
    concessions: 0,
    repairs: 0,
    closingCost: 1_000,
  });
  assert.equal(result.commission, 5_000);
  assert.equal(result.net, -26_000);
  assert.equal(formatMoney(result.net), '-$26,000');
});

test('blank, junk, and negative inputs become zero', () => {
  assert.equal(parseMoney(''), 0);
  assert.equal(parseMoney('abc'), 0);
  assert.equal(parseMoney('-20'), 0);
  assert.equal(parseMoney('$550,000'), 550_000);
  assert.equal(parsePercent(''), 0);
  assert.equal(parsePercent('5%'), 5);
  assert.equal(parsePercent('150'), 100);
  assert.equal(parsePercent('-3'), 0);
  const result = sellerNet({
    salePrice: 100_000,
    mortgagePayoff: -5,
    commissionPercent: -1,
    concessions: -10,
    repairs: Number.NaN,
    closingCost: 0,
  });
  assert.equal(result.net, 100_000);
});

test('zero price and zero costs', () => {
  const result = sellerNet({
    salePrice: 0,
    mortgagePayoff: 0,
    commissionPercent: 0,
    concessions: 0,
    repairs: 0,
    closingCost: 0,
  });
  assert.equal(result.commission, 0);
  assert.equal(result.net, 0);
});
