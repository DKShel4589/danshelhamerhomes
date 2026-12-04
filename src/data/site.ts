/**
 * SITE CONTENT — Dan, edit this file.
 *
 * Search for "TODO". Each one is something only you know.
 * Blank phone, email, license, address, booking link, and disclosure
 * fields stay off the page until you fill them in. Schema uses the
 * literal placeholder TODO for anything still blank.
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
  detail: string;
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

export const site = {
  name: 'Dan Shelhamer',
  descriptor: 'Arizona Real Estate',
  tagline: 'A Better Perspective on Real Estate.',
  supporting: 'Local Expertise. Strategic Thinking. Real Results.',
  positioning: "A Realtor's Expertise. An Investor's Perspective.",
  promise: 'Helping people make smarter real estate decisions.',
  brokerage: 'Done Deal Realty',
  url: 'https://danshelhamerhomes.com',
  state: 'Arizona',

  // TODO: phone — the number you want clients to call and text.
  phone: '',
  // TODO: email — the address for the site and for Netlify form notifications.
  email: '',
  // TODO: license number — your Arizona real estate license number.
  licenseNumber: '',
  // TODO: brokerage street — Done Deal Realty street address.
  brokerageStreet: '',
  // TODO: brokerage city — office city. Do not guess.
  brokerageCity: '',
  // TODO: brokerage ZIP — office ZIP code.
  brokeragePostalCode: '',
  // TODO: booking URL — your scheduling link. Schedule buttons use the contact page until this is a real URL.
  bookingUrl: '',
  // TODO: principal buyer disclosure — the exact wording your brokerage requires when you buy directly, as a principal, rather than representing the seller.
  principalBuyerDisclosure: '',

  // TODO: headshot — replace public/images/headshot-placeholder.svg with your photo
  // and set this path, for example "/images/dan-shelhamer.jpg".
  // The placeholder label stays while the path contains "placeholder".
  headshot: '/images/headshot-placeholder.svg',
  headshotAlt: 'Placeholder for Dan Shelhamer’s headshot. Not a photograph of him.',

  // TODO: short bio — replace this starter with your own words, then set shortBioIsStarter to false.
  shortBioIsStarter: true,
  shortBio:
    'I’m Dan Shelhamer. I help people across the Phoenix metro buy, sell, and invest with a clearer strategy. This introduction is a starter until I replace it with my own story.',

  // TODO: long bio — your About page, in your own words. Blank lines become paragraphs.
  // Leave this empty until you write it. Do not add years, sales counts, or awards unless you want them published.
  longBio: '',

  // TODO: reviews — replace each card with a real client’s words, then set placeholder to false.
  reviews: [
    {
      quote: 'Your review here',
      name: 'Client name',
      detail: 'City · Bought or sold',
      placeholder: true,
    },
    {
      quote: 'Your review here',
      name: 'Client name',
      detail: 'City · Bought or sold',
      placeholder: true,
    },
    {
      quote: 'Your review here',
      name: 'Client name',
      detail: 'City · Bought or sold',
      placeholder: true,
    },
  ] as Review[],

  // TODO: social links — paste a full URL, or leave href empty to hide the link.
  social: [
    { label: 'Instagram', href: '' },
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

export const headshotIsPlaceholder = site.headshot.toLowerCase().includes('placeholder');

export function filled(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !/^todo\b/i.test(trimmed);
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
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
