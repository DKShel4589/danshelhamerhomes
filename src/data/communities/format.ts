/** Shared market-figure formatters. Revise the numbers in each community file, not in the page template. */

export const LAST_VERIFIED_ISO = '2026-12-07';
export const LAST_VERIFIED_LABEL = 'December 7, 2026';

/** Required on every market snapshot. Do not paraphrase this sentence. */
export const ARMLS_SOURCE_LINE =
  'Based on information from the Arizona Regional Multiple Listing Service for the period December 7, 2025 through December 7, 2026. Data deemed reliable but not guaranteed.';

export const MARKET_AS_OF = 'December 7, 2026';
export const MARKET_PERIOD = 'December 7, 2025 through December 7, 2026';

export function money(amount: number): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
}

export function moneyCents(amount: number): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function sqft(amount: number): string {
  return amount.toLocaleString('en-US');
}

export function pricePerSqFt(amount: number): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function daysLabel(amount: number): string {
  return Number.isInteger(amount)
    ? String(amount)
    : amount.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export type SizeRange = {
  /** Used when `lead` is omitted: "{label} in that period ranged from …" */
  label: string;
  /** Replaces the "{label} in that period ranged" opening. */
  lead?: string;
  sqftMin: number;
  sqftMax: number;
  lotMin?: number;
  lotMax?: number;
  acresMin?: string;
  acresMax?: string;
  yearMin: number;
  yearMax: number;
};

export function sizeSentence(size: SizeRange): string {
  const lead = size.lead ?? `${size.label} in that period ranged`;
  const lots =
    size.lotMin != null && size.lotMax != null
      ? ` on lots of ${sqft(size.lotMin)} to ${sqft(size.lotMax)} square feet${
          size.acresMin && size.acresMax ? ` (about ${size.acresMin} to ${size.acresMax} acres)` : ''
        }`
      : '';
  return `${lead} from ${sqft(size.sqftMin)} to ${sqft(size.sqftMax)} square feet${lots}, and were built from ${size.yearMin} to ${size.yearMax}.`;
}
