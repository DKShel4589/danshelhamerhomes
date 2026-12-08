import type { ImageMetadata } from 'astro';

/**
 * Closed sales Dan can describe with verified figures.
 * Leave this empty until each story has a source, a date it was checked,
 * and numbers taken from that source. Do not add a sample result.
 */
export type SellerCaseStudy = {
  slug: string;
  title: string;
  /** Plain words, such as traditional listing, as-is, or cash sale. */
  kind: string;
  challenge: string;
  strategy: string;
  result: string;
  /** Verified figures only. Omit a field to leave that stat off the page. */
  salePrice?: string;
  daysOnMarket?: string;
  listToSale?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  /** Where the numbers were confirmed, in plain language. */
  source: string;
  /** ISO date (YYYY-MM-DD) the figures were checked against that source. */
  verifiedDate: string;
};

export const sellerCaseStudies: SellerCaseStudy[] = [];
