/**
 * Testimonials for buyer pages.
 * Leave this empty until a quote has been checked against its source.
 * Do not add a paraphrase, a star rating, or a review that is not in this file.
 */
export type VerifiedTestimonial = {
  quote: string;
  name: string;
  /** Where the words were confirmed, in plain language. */
  source: string;
  /** ISO date (YYYY-MM-DD) the quote was checked against that source. */
  verifiedDate: string;
  /** Optional detail that was part of the verified review, such as a city. */
  detail?: string;
};

export const verifiedTestimonials: VerifiedTestimonial[] = [];
