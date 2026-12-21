import { googleReviews, googleReviewsUrl } from './reviews';

export { googleReviewsUrl };

/**
 * SITE CONTENT — Dan, edit this file.
 *
 * Search for "TODO". Each one is something only you know.
 * Phone and email are published. License, office address, booking link,
 * and the principal-buyer disclosure stay off the public site until they
 * are real. Do not print a stand-in for a blank field.
 * Private list: docs/dev-checklist.md.
 *
 * Also edit:
 * - Community guides: src/content/communities/*.md
 * - Market insights: src/content/blog/*.md
 * - Privacy and terms: src/pages/privacy.astro and src/pages/terms.astro
 * - Brand rules: docs/brand-guide.md
 */

export type Review = {
  quote: string;
  name: string;
  /** Set only when the source confirmed a star rating. */
  stars?: 5;
  /** Keep true until this is a real client review. */
  placeholder: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type City = {
  name: string;
  slug: string;
  region: string;
};

/**
 * Visible on community CTAs. Change this one string if the legal brokerage name changes.
 */
export const brokerageLine =
  'Dan Shelhamer, REALTOR®, Done Deal. Arizona license SA708630000.';

export const site = {
  name: 'Dan Shelhamer',
  descriptor: 'Arizona Real Estate',
  tagline: 'A Better Perspective on Real Estate.',
  supporting: 'Local Expertise. Strategic Thinking. Real Results.',
  positioning: "A Realtor's Expertise. An Investor's Perspective.",
  promise: 'Helping people make smarter real estate decisions.',
  brokerage: 'Done Deal',
  url: 'https://danshelhamerhomes.com',
  state: 'Arizona',

  phone: '(480) 973-5855',
  email: 'Dan@swifthometeam.com',
  // TODO: license number — your Arizona real estate license number.
  licenseNumber: '',
  // TODO: brokerage street — Done Deal street address.
  brokerageStreet: '',
  // TODO: brokerage city — office city. Do not guess.
  brokerageCity: '',
  // TODO: brokerage ZIP — office ZIP code.
  brokeragePostalCode: '',
  // TODO: booking URL — your scheduling link. Schedule buttons use the contact page until this is a real URL.
  bookingUrl: '',
  // TODO: principal buyer disclosure — the exact wording your brokerage requires when you buy directly, as a principal, rather than representing the seller.
  principalBuyerDisclosure: '',

  // Approved portrait: src/assets/photos/dan-shelhamer.png
  headshotAlt: 'Dan Shelhamer, Arizona Realtor',

  // Public introduction approved in the website brief. Not a stand-in.
  shortBioIsStarter: false,
  shortBio:
    'I’m Dan Shelhamer, an Arizona Realtor and real estate investor who believes the best real estate decisions start with understanding all of your options.',

  // TODO: long bio — your About page, in your own words. Blank lines become paragraphs.
  // Leave this empty until you write it. Do not add years, sales counts, or awards unless you want them published.
  longBio: '',

  // Google reviews from Dan's time with the Klaus Team. Quoted exactly in src/data/reviews.ts.
  reviews: googleReviews,

  // TODO: social links — paste a full URL, or leave href empty to hide the link.
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/eastvalleylocal/' },
    { label: 'Facebook', href: '' },
    { label: 'LinkedIn', href: '' },
    { label: 'YouTube', href: '' },
  ] as SocialLink[],
};

/** Slugs must match filenames in src/content/communities/. */
export const cities: City[] = [
  { name: 'Scottsdale', slug: 'scottsdale', region: 'Phoenix metro' },
  { name: 'Gilbert', slug: 'gilbert', region: 'East Valley' },
  { name: 'Chandler', slug: 'chandler', region: 'East Valley' },
  { name: 'Mesa', slug: 'mesa', region: 'East Valley' },
  { name: 'Queen Creek', slug: 'queen-creek', region: 'East Valley' },
  { name: 'Phoenix', slug: 'phoenix', region: 'Phoenix metro' },
  { name: 'Paradise Valley', slug: 'paradise-valley', region: 'Phoenix metro' },
  { name: 'Tempe', slug: 'tempe', region: 'East Valley' },
  { name: 'Apache Junction', slug: 'apache-junction', region: 'East Valley' },
  { name: 'San Tan Valley', slug: 'san-tan-valley', region: 'East Valley' },
  { name: 'Surprise', slug: 'surprise', region: 'West Valley' },
  { name: 'Goodyear', slug: 'goodyear', region: 'West Valley' },
];

/** The approved portrait is in the image pipeline. */
export const headshotIsPlaceholder = false;

/** Homepage and About introduction. No years, sales counts, or awards. */
export const introParagraphs = [
  site.shortBio,
  'My experience on both sides of real estate allows me to look beyond the traditional transaction. Whether you’re buying your next home, maximizing the value of your current property, exploring a cash offer, or identifying an investment opportunity, I bring a strategic, numbers-driven approach to helping you achieve your goals.',
  'Real estate isn’t one-size-fits-all. Your strategy shouldn’t be either.',
] as const;

export function filled(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !/^todo\b/i.test(trimmed);
}

/** tel: link. A 10-digit US number is written as +1 E.164. */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `tel:+${digits}`;
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** sms: link using the same number as phoneHref. */
export function smsHref(phone: string): string {
  return phoneHref(phone).replace(/^tel:/, 'sms:');
}

export function brokerageAddressLine(): string {
  return [site.brokerageStreet, site.brokerageCity, site.brokeragePostalCode].filter((part) => filled(part)).join(', ');
}

/** Schedule buttons go to the booking link once it exists, and to the contact page until then. */
export function scheduleHref(): string {
  return filled(site.bookingUrl) ? site.bookingUrl : '/contact/';
}

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/buy/', label: 'Buy' },
  { href: '/sell/', label: 'Sell' },
  { href: '/cash-offer/', label: 'Cash Offer' },
  { href: '/invest/', label: 'Invest' },
  { href: '/communities/', label: 'Communities' },
  { href: '/market-insights/', label: 'Market Insights' },
] as const;

export const benefits = [
  {
    title: 'Local Arizona knowledge',
    text: 'I work the Valley in person, from a first home in Mesa to a house in Paradise Valley. The advice starts with the street, not a national average.',
  },
  {
    title: 'An investor’s read',
    text: 'I look at a house as a place to live and as a financial decision. That second look changes which offer is actually smart.',
  },
  {
    title: 'Negotiation with a plan',
    text: 'We decide what matters, what you can give, and when to walk, before the other side sets the pace.',
  },
  {
    title: 'A plan that fits you',
    text: 'Timing, budget, and how you want the process to feel come first. The paperwork follows that, not the other way around.',
  },
  {
    title: 'More than one path',
    text: 'If a standard listing is a poor fit, we look at another structure. Creative does not mean careless.',
  },
  {
    title: 'List it, or sell direct',
    text: 'You can list with me, or ask what a direct cash sale would look like. I will compare the two with you before you choose.',
  },
  {
    title: 'Assumable mortgages',
    text: 'When a loan might transfer, I will tell you what to ask the lender and what still has to be verified. I will not guess a rate.',
  },
  {
    title: 'New construction',
    text: 'I can read a builder contract with you, including incentives the builder is actually offering on that community. The number comes from the paperwork, not from me.',
  },
  {
    title: 'Decisions from the numbers',
    text: 'Price, payment, and risk start with the data we can check. Then we talk about what the data does not show.',
  },
] as const;
