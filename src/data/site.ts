/**
 * SITE CONTENT — Dan, edit this file.
 *
 * Search for "TODO". Each one is something only you know.
 * The public site hides empty phone, email, license, and address fields
 * and says "to be added" until you fill them in. Schema uses the word TODO
 * for anything still blank.
 *
 * Also edit:
 * - Community guides: src/content/communities/*.md
 * - Blog posts: src/content/blog/*.md
 * - Privacy and terms: src/pages/privacy.astro and src/pages/terms.astro
 */

export type Review = {
  quote: string;
  name: string;
  detail: string;
  /** Keep true until this is a real client review. The site badges every true item as a placeholder. */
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
  role: 'Realtor & Cash Home Buyer',
  team: 'Swift Home Team',
  brokerage: 'Done Deal Realty',
  url: 'https://danshelhamerhomes.com',
  state: 'Arizona',
  regionLabel: 'Phoenix metro & East Valley',

  // TODO: phone — the number you want clients to call and text.
  phone: '',
  // TODO: email — the address you want on the site. Also use it for Netlify form notifications.
  email: '',
  // TODO: license number — your Arizona real estate license number.
  licenseNumber: '',
  // TODO: brokerage street — Done Deal Realty street address.
  brokerageStreet: '',
  // TODO: brokerage city — office city. Do not guess.
  brokerageCity: '',
  // TODO: brokerage ZIP — office ZIP code.
  brokeragePostalCode: '',

  // TODO: headshot — replace public/images/headshot-placeholder.svg with your photo
  // and put the new public path here, for example "/images/dan-shelhamer.jpg".
  // The placeholder label stays while this path contains the word "placeholder".
  headshot: '/images/headshot-placeholder.svg',
  headshotAlt: 'Placeholder for Dan Shelhamer’s headshot. Not a photograph.',

  // TODO: short bio — replace the starter sentence with your own words, then set shortBioIsStarter to false.
  shortBioIsStarter: true,
  shortBio:
    'Dan Shelhamer is a Realtor and cash home buyer with Swift Home Team at Done Deal Realty. He works with people buying, selling, and investing in homes across the Phoenix metro and East Valley.',

  // TODO: long bio — your About page story, in your own words. Leave this empty until you write it.
  // Blank lines become paragraphs. Do not add years, sales counts, or awards unless you want them published.
  longBio: '',

  // TODO: reviews — replace each card with a real client’s words and name, then set placeholder to false.
  // Leave placeholder true for any card that is not a real review. The site will keep the Placeholder badge.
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

  // TODO: social links — paste a full URL or leave href as an empty string to hide the link.
  social: [
    { label: 'Instagram', href: '' },
    { label: 'Facebook', href: '' },
    { label: 'LinkedIn', href: '' },
    { label: 'YouTube', href: '' },
  ] as SocialLink[],
};

/**
 * Cities Dan serves. Slugs must match filenames in src/content/communities/.
 * Surprise and Goodyear are labeled West Valley because they sit west of Phoenix.
 * The East Valley label follows the cities Dan grouped that way.
 */
export const cities: City[] = [
  { name: 'Mesa', slug: 'mesa', region: 'East Valley' },
  { name: 'Gilbert', slug: 'gilbert', region: 'East Valley' },
  { name: 'Chandler', slug: 'chandler', region: 'East Valley' },
  { name: 'Queen Creek', slug: 'queen-creek', region: 'East Valley' },
  { name: 'Scottsdale', slug: 'scottsdale', region: 'Phoenix metro' },
  { name: 'Apache Junction', slug: 'apache-junction', region: 'East Valley' },
  { name: 'San Tan Valley', slug: 'san-tan-valley', region: 'East Valley' },
  { name: 'Surprise', slug: 'surprise', region: 'West Valley' },
  { name: 'Goodyear', slug: 'goodyear', region: 'West Valley' },
];

export const headshotIsPlaceholder = site.headshot.toLowerCase().includes('placeholder');

/** True when a config string is ready to show. Blank values and anything starting with TODO stay off the page. */
export function filled(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !/^todo\b/i.test(trimmed);
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function brokerageAddressLine(): string {
  return [site.brokerageStreet, site.brokerageCity, site.brokeragePostalCode]
    .filter((part) => filled(part))
    .join(', ');
}

export const nav = [
  { href: '/buy/', label: 'Buy' },
  { href: '/sell/', label: 'Sell' },
  { href: '/invest/', label: 'Invest' },
  { href: '/communities/', label: 'Communities' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
] as const;
