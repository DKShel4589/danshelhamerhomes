/**
 * Client-side seller net estimate.
 * Dollars are rounded to the cent. Negative inputs are treated as zero.
 * Compensation percent is clamped to 0 through 100.
 * The result is an estimate. It is not a settlement statement.
 */

export type SellerNetInput = {
  salePrice: number;
  mortgagePayoff: number;
  commissionPercent: number;
  concessions: number;
  repairs: number;
  closingCost: number;
};

export type SellerNetResult = {
  salePrice: number;
  mortgagePayoff: number;
  commissionPercent: number;
  commission: number;
  concessions: number;
  repairs: number;
  closingCost: number;
  net: number;
};

/** Example starting values. Every field on the page is editable. */
export const sellerNetDefaults: SellerNetInput = {
  salePrice: 550_000,
  mortgagePayoff: 200_000,
  commissionPercent: 5,
  concessions: 2_500,
  repairs: 2_500,
  closingCost: 5_500,
};

function money(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.round(value * 100) / 100;
}

function percent(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  if (value > 100) return 100;
  return Math.round(value * 100) / 100;
}

export function sellerNet(input: SellerNetInput): SellerNetResult {
  const salePrice = money(input.salePrice);
  const mortgagePayoff = money(input.mortgagePayoff);
  const commissionPercent = percent(input.commissionPercent);
  const concessions = money(input.concessions);
  const repairs = money(input.repairs);
  const closingCost = money(input.closingCost);
  const commission = money(salePrice * (commissionPercent / 100));
  const net = Math.round((salePrice - mortgagePayoff - commission - concessions - repairs - closingCost) * 100) / 100;
  return {
    salePrice,
    mortgagePayoff,
    commissionPercent,
    commission,
    concessions,
    repairs,
    closingCost,
    net,
  };
}

export function parseMoney(raw: string): number {
  const cleaned = raw.replace(/[$,\s]/g, '');
  if (!cleaned) return 0;
  return money(Number(cleaned));
}

export function parsePercent(raw: string): number {
  const cleaned = raw.replace(/[%\s,]/g, '');
  if (!cleaned) return 0;
  return percent(Number(cleaned));
}

export function formatMoney(value: number): string {
  const cents = Math.round(value * 100) / 100;
  const hasCents = Math.abs(cents - Math.trunc(cents)) > 0.001;
  const formatted = Math.abs(cents).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return cents < 0 ? `-${formatted}` : formatted;
}

export function formatPercent(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return String(rounded);
}
