/**
 * Maps a verified Netlify Forms submission to a Follow Up Boss
 * POST /v1/events body.
 *
 * CRM naming spec (Dec 7, 2026) wins where it differs from the earlier plan.
 *
 * Event type by Netlify form name:
 * - weekend-email, newsletter, market-report, assumable-alert, relocation-guide,
 *   incentives-updates, eastvalley-updates-gilbert, eastvalley-updates-chandler,
 *   eastvalley-updates-queen-creek, eastvalley-updates-apache-junction -> Registration
 * - home-value, home-valuation, cash-offer -> Seller Inquiry
 * - listing-alert, buyer-criteria -> Property Inquiry
 * - ask-dan, tour, contact, investment-inquiry -> General Inquiry
 * - any other form name -> General Inquiry
 *
 * Tags are lowercase and hyphenated. Every form gets form-<form-name>.
 * That matches the new-form list (form-weekend-email, form-home-value,
 * form-listing-alert, form-ask-dan, form-tour, form-relocation-guide)
 * and the existing forms (form-contact, form-cash-offer, form-home-valuation,
 * form-buyer-criteria, form-investment-inquiry, form-newsletter,
 * form-assumable-alert).
 *
 * newsletter-weekend-events is applied to the weekend-email form itself,
 * and to any other form only when the optional box is checked.
 * The earlier weekend-email-optin tag is not used.
 *
 * interest-listing-cma and interest-cash-offer come from the "I want" answer.
 * "Compare" and "not sure" get both. A personal market analysis gets
 * interest-listing-cma only. The cash-offer form gets interest-cash-offer.
 *
 * community-{slug}, city-{slug}, budget-{min}-{max}, and guide-{slug}
 * are added when those answers are present. "Under $400,000" is budget-0-400.
 * "$900,000 or more" is budget-900-plus. "Not sure" and "Still exploring"
 * omit the budget tag. "$1 million+" is budget-1000-plus. A phrase such as
 * "$750,000 to $1 million" uses both ends.
 *
 * Every lead also gets source-danshelhamerhomes. The event sends top-level
 * source and system as danshelhamerhomes.com so Follow Up Boss records that
 * lead source instead of <unspecified>. pageUrl is https://danshelhamerhomes.com
 * plus the form page path, and pageTitle is included when the submission has
 * one. An existing pageUrl or pageTitle is left as it is. The X-System header
 * stays danshelhamerhomes-netlify. The tag website-test is never applied.
 *
 * Action plans (one per lead, started only after a successful event):
 * - home-value, home-valuation -> plan 5, for every "I want" answer
 * - listing-alert, buyer-criteria, tour, relocation-guide -> plan 3
 * - weekend-email, newsletter, assumable-alert, ask-dan, contact,
 *   cash-offer, investment-inquiry, and anything else -> no plan
 *
 * person.assignedUserId is 79 (Dan Shelhamer). Follow Up Boss documents that
 * field on POST /v1/events as "ID of the agent assigned to this person."
 * The same docs de-duplicate people by email or phone and leave source
 * assignment to Lead Flow. They do not promise that assignedUserId changes
 * the owner of a person who already has one. This mapper always sends 79
 * and does not make a follow-up call that could take a lead from someone
 * else. Whether FUB honors the field for an existing contact was not
 * checked here, because this work must not call the live API.
 *
 * A home-value address is sent on the event property object (street, city,
 * state). FUB says person.addresses is where the person can be contacted,
 * not the home they asked about, so the property address is not copied there.
 *
 * propertySearch is included only when a price range was given. "Not sure"
 * and a blank range omit it. minPrice and maxPrice are whole dollars.
 */

export const FUB_SOURCE = 'danshelhamerhomes.com';
export const FUB_SYSTEM = 'danshelhamerhomes.com';
export const FUB_SITE_ORIGIN = 'https://danshelhamerhomes.com';
export const DAN_ASSIGNED_USER_ID = 79;
export const SOURCE_TAG = 'source-danshelhamerhomes';

/**
 * One Follow Up Boss action plan id per form. null means do not start a plan.
 * A lead never receives more than one plan from a single submission.
 */
export const ACTION_PLAN_BY_FORM = {
  'home-value': 5,
  'home-valuation': 5,
  'listing-alert': 3,
  'buyer-criteria': 3,
  tour: 3,
  'relocation-guide': 3,
  'weekend-email': null,
  newsletter: null,
  'incentives-updates': null,
  'eastvalley-updates-gilbert': null,
  'eastvalley-updates-chandler': null,
  'eastvalley-updates-queen-creek': null,
  'eastvalley-updates-apache-junction': null,
  'assumable-alert': null,
  'ask-dan': null,
  contact: null,
  'cash-offer': null,
  'investment-inquiry': null,
} as const;

export const FORM_EVENT_TYPES = {
  'weekend-email': 'Registration',
  newsletter: 'Registration',
  'market-report': 'Registration',
  'assumable-alert': 'Registration',
  'relocation-guide': 'Registration',
  'incentives-updates': 'Registration',
  'eastvalley-updates-gilbert': 'Registration',
  'eastvalley-updates-chandler': 'Registration',
  'eastvalley-updates-queen-creek': 'Registration',
  'eastvalley-updates-apache-junction': 'Registration',
  'home-value': 'Seller Inquiry',
  'home-valuation': 'Seller Inquiry',
  'cash-offer': 'Seller Inquiry',
  'listing-alert': 'Property Inquiry',
  'buyer-criteria': 'Property Inquiry',
  'ask-dan': 'General Inquiry',
  tour: 'General Inquiry',
  contact: 'General Inquiry',
  'investment-inquiry': 'General Inquiry',
} as const;

export type FubEventType = 'Registration' | 'Seller Inquiry' | 'Property Inquiry' | 'General Inquiry';

export type FubEvent = {
  source: string;
  system: string;
  type: FubEventType;
  message: string;
  pageUrl?: string;
  pageTitle?: string;
  person: {
    firstName?: string;
    lastName?: string;
    assignedUserId: number;
    emails?: { value: string }[];
    phones?: { value: string }[];
    tags: string[];
  };
  property?: {
    street: string;
    city?: string;
    state: string;
  };
  propertySearch?: {
    neighborhood?: string;
    city?: string;
    state: string;
    minPrice?: number;
    maxPrice?: number;
  };
};

const SELLER_FORMS = new Set(['home-value', 'home-valuation', 'cash-offer']);

const COMMUNITY_NAMES: Record<string, string> = {
  eastmark: 'Eastmark',
  'las-sendas': 'Las Sendas',
  agritopia: 'Agritopia',
  'cadence-at-gateway': 'Cadence at Gateway',
  'harvest-queen-creek': 'Harvest Queen Creek',
  'blossom-rock': 'Blossom Rock',
  'radiance-at-superstition-vistas': 'Radiance at Superstition Vistas',
  'events-hub': 'East Valley',
};

const CITY_NAMES: Record<string, string> = {
  'apache-junction': 'Apache Junction',
  chandler: 'Chandler',
  gilbert: 'Gilbert',
  goodyear: 'Goodyear',
  mesa: 'Mesa',
  'paradise-valley': 'Paradise Valley',
  phoenix: 'Phoenix',
  'queen-creek': 'Queen Creek',
  'san-tan-valley': 'San Tan Valley',
  scottsdale: 'Scottsdale',
  surprise: 'Surprise',
  tempe: 'Tempe',
};

const FORM_LABELS: Record<string, string> = {
  'weekend-email': 'Weekend events email',
  'home-value': 'Home value request',
  'home-valuation': 'Home valuation',
  'cash-offer': 'Cash offer request',
  'listing-alert': 'New listing alert',
  'buyer-criteria': 'Buyer criteria',
  'assumable-alert': 'Assumable home alert',
  newsletter: 'Market insights email',
  'incentives-updates': 'Builder incentives update',
  'eastvalley-updates-gilbert': 'East Valley updates, Gilbert',
  'eastvalley-updates-chandler': 'East Valley updates, Chandler',
  'eastvalley-updates-queen-creek': 'East Valley updates, Queen Creek',
  'eastvalley-updates-apache-junction': 'East Valley updates, Apache Junction',
  'market-report': 'Market report signup',
  'relocation-guide': 'Relocation guide',
  'ask-dan': 'Question for Dan',
  tour: 'Community tour request',
  contact: 'Contact',
  'investment-inquiry': 'Investment inquiry',
};

const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  'property-address': 'Property address',
  address: 'Address',
  city: 'City',
  cities: 'Cities',
  areas: 'Areas',
  area: 'Area considering',
  interest: 'I want',
  timeframe: 'Timing',
  timing: 'Timing',
  'price-range': 'Price range',
  'property-type': 'Property type',
  topic: 'This is about',
  message: 'Message',
  notes: 'Notes',
  'equity-gap-cash': 'Cash for the equity gap',
  'loan-type': 'Loan type',
  'assumable-interest': 'Assumable interest',
  guide: 'Guide',
  guide_name: 'Guide',
  'guide-name': 'Guide',
  consent: 'Consent',
  'weekend-email-optin': 'Weekend email opt-in',
};

const FIELD_ORDER = [
  'name',
  'email',
  'phone',
  'property-address',
  'address',
  'city',
  'cities',
  'areas',
  'area',
  'interest',
  'timeframe',
  'timing',
  'price-range',
  'property-type',
  'topic',
  'message',
  'notes',
  'equity-gap-cash',
  'loan-type',
  'assumable-interest',
  'guide',
  'guide_name',
  'guide-name',
  'consent',
  'weekend-email-optin',
];

const SKIP_FIELDS = new Set([
  'bot-field',
  'form-name',
  'form_name',
  'form_type',
  'form-type',
  'source',
  'ip',
  'user_agent',
  'user-agent',
  'page_path',
  'page-path',
  'page',
  'pageUrl',
  'page_url',
  'page-url',
  'pageTitle',
  'page_title',
  'page-title',
]);

const MULTI_FIELDS = new Set(['cities', 'areas']);

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function coerceFields(input: unknown): Record<string, unknown> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const obj = input as Record<string, unknown>;
  if (obj.payload && typeof obj.payload === 'object' && !Array.isArray(obj.payload)) {
    return coerceFields(obj.payload);
  }
  if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) {
    const fields = { ...(obj.data as Record<string, unknown>) };
    if (fields['form-name'] == null && typeof obj.form_name === 'string') {
      fields['form-name'] = obj.form_name;
    }
    return fields;
  }
  return { ...obj };
}

export function formNameOf(input: unknown): string {
  const fields = coerceFields(input);
  return firstText(fields, ['form-name', 'form_name', 'form_type', 'form-type']);
}

export function mapSubmission(input: unknown): FubEvent {
  const fields = coerceFields(input);
  const formName = slugify(formNameOf(fields));
  const type = eventTypeFor(formName);
  const communityRaw = firstText(fields, ['community']);
  const communitySlug = slugify(communityRaw);
  const cityValues = listField(fields, 'city').concat(listField(fields, 'cities'), listField(fields, 'areas'));
  const guideRaw = firstText(fields, ['guide', 'guide_name', 'guide-name']);
  const priceRaw = firstText(fields, ['price-range']);
  const price = priceRaw ? parsePriceRange(priceRaw) : null;
  const interestRaw = firstText(fields, ['interest']);
  const topicRaw = firstText(fields, ['topic', 'about', 'this-is-about']);
  const address = firstText(fields, ['property-address', 'address']);
  const pagePath = firstText(fields, ['page_path', 'page-path', 'page']);

  const tags: string[] = [SOURCE_TAG];
  if (formName) tags.push(`form-${formName}`);
  if (formName !== 'tour' && /\btour\b/i.test(topicRaw)) tags.push('form-tour');
  if (formName === 'weekend-email' || optedIntoWeekendEmail(fields)) tags.push('newsletter-weekend-events');
  for (const tag of interestTags(formName, interestRaw)) tags.push(tag);
  if (communitySlug) tags.push(`community-${communitySlug}`);
  for (const city of unique(cityValues.map(slugify).filter(Boolean))) tags.push(`city-${city}`);
  if (price) tags.push(price.tag);
  const guideSlug = slugify(guideRaw);
  if (guideSlug) tags.push(`guide-${guideSlug}`);

  const name = splitName(firstText(fields, ['name', 'first-name', 'first_name']));
  const email = firstText(fields, ['email']);
  const phone = firstText(fields, ['phone']);
  const cityLabel = cityValues.length === 1 ? placeName(cityValues[0]) : '';
  const communityLabel = communitySlug ? placeName(communityRaw) : '';

  const person: FubEvent['person'] = {
    assignedUserId: DAN_ASSIGNED_USER_ID,
    tags: unique(tags),
  };
  if (name.firstName) person.firstName = name.firstName;
  if (name.lastName) person.lastName = name.lastName;
  if (email) person.emails = [{ value: email }];
  if (phone) person.phones = [{ value: phone }];

  const pageUrl = pageUrlFor(fields, pagePath);
  const pageTitle = pageTitleFor(fields);

  const event: FubEvent = {
    source: FUB_SOURCE,
    system: FUB_SYSTEM,
    type,
    message: buildMessage({
      formName,
      type,
      communitySlug,
      citySlug: cityValues.length === 1 ? slugify(cityValues[0]) : cityValues.map(slugify).filter(Boolean).join(', '),
      pagePath,
      fields,
    }),
    person,
  };
  if (pageUrl && !event.pageUrl) event.pageUrl = pageUrl;
  if (pageTitle && !event.pageTitle) event.pageTitle = pageTitle;

  if (address && SELLER_FORMS.has(formName)) {
    event.property = {
      street: address,
      state: 'AZ',
      ...(cityLabel ? { city: cityLabel } : {}),
    };
  }

  if (price) {
    event.propertySearch = {
      state: 'AZ',
      ...(communityLabel ? { neighborhood: communityLabel } : {}),
      ...(cityLabel ? { city: cityLabel } : {}),
      ...(price.min != null ? { minPrice: price.min } : {}),
      ...(price.max != null ? { maxPrice: price.max } : {}),
    };
  }

  return event;
}

export function eventTypeFor(formName: string): FubEventType {
  const known = FORM_EVENT_TYPES[formName as keyof typeof FORM_EVENT_TYPES];
  return known ?? 'General Inquiry';
}

export function actionPlanIdFor(formName: string): number | null {
  if (!Object.prototype.hasOwnProperty.call(ACTION_PLAN_BY_FORM, formName)) return null;
  return ACTION_PLAN_BY_FORM[formName as keyof typeof ACTION_PLAN_BY_FORM];
}

export function parsePriceRange(value: string): { min?: number; max?: number; tag: string } | null {
  const text = value.trim();
  if (!text || /^(not sure|still exploring)$/i.test(text)) return null;
  const amounts = dollarAmounts(text);
  if (amounts.length === 0) return null;
  const lower = text.toLowerCase();
  if (lower.startsWith('under') || /\bunder\b/.test(lower)) {
    const max = amounts[0];
    return { max, tag: `budget-0-${Math.round(max / 1000)}` };
  }
  const openEnded =
    lower.includes('or more') || lower.includes('or higher') || lower.includes('+') || /\bplus\b/.test(lower);
  if (amounts.length === 1 && openEnded) {
    const min = amounts[0];
    return { min, tag: `budget-${Math.round(min / 1000)}-plus` };
  }
  if (amounts.length >= 2) {
    const min = Math.min(amounts[0], amounts[1]);
    const max = Math.max(amounts[0], amounts[1]);
    return { min, max, tag: `budget-${Math.round(min / 1000)}-${Math.round(max / 1000)}` };
  }
  return null;
}

function dollarAmounts(value: string): number[] {
  const amounts: number[] = [];
  const comma = value.match(/\$?\d{1,3}(?:,\d{3})+/g) ?? [];
  for (const match of comma) {
    const amount = Number(match.replace(/[$,]/g, ''));
    if (Number.isFinite(amount) && amount > 0) amounts.push(amount);
  }
  for (const match of value.matchAll(/\$?\s*(\d+(?:\.\d+)?)\s*million\b/gi)) {
    const amount = Math.round(Number(match[1]) * 1_000_000);
    if (Number.isFinite(amount) && amount > 0) amounts.push(amount);
  }
  return amounts;
}

function interestTags(formName: string, interest: string): string[] {
  const value = interest.toLowerCase();
  if (value) {
    if (value.includes('not sure') || value.includes('compare')) {
      return ['interest-listing-cma', 'interest-cash-offer'];
    }
    if (value.includes('market analysis') || value.includes('cma')) return ['interest-listing-cma'];
    if (value.includes('cash')) return ['interest-cash-offer'];
  }
  if (formName === 'cash-offer') return ['interest-cash-offer'];
  return [];
}

function optedIntoWeekendEmail(fields: Record<string, unknown>): boolean {
  const value = firstText(fields, ['weekend-email-optin', 'weekend_email_optin']).toLowerCase();
  return value === 'yes' || value === 'on' || value === 'true' || value === '1' || value.startsWith('agree');
}

function buildMessage(input: {
  formName: string;
  type: string;
  communitySlug: string;
  citySlug: string;
  pagePath: string;
  fields: Record<string, unknown>;
}): string {
  const label = FORM_LABELS[input.formName] ?? (input.formName || 'Form');
  const lines = [`${label}${input.formName ? ` (${input.formName})` : ''}`, `Follow Up Boss event: ${input.type}`];
  if (input.communitySlug) lines.push(`Community: ${input.communitySlug}`);
  if (input.citySlug) lines.push(`City: ${input.citySlug}`);
  if (input.pagePath) lines.push(`Page: ${input.pagePath}`);
  lines.push('');

  const keys = Object.keys(input.fields)
    .filter((key) => !SKIP_FIELDS.has(key))
    .sort((a, b) => fieldRank(a) - fieldRank(b) || a.localeCompare(b));

  for (const key of keys) {
    const values = key === 'city' || MULTI_FIELDS.has(key) ? listField(input.fields, key) : textList(input.fields[key], false);
    if (values.length === 0) continue;
    lines.push(`${FIELD_LABELS[key] ?? key}: ${values.join(', ')}`);
  }

  return lines.join('\n').trim();
}

function fieldRank(key: string): number {
  const index = FIELD_ORDER.indexOf(key);
  return index === -1 ? FIELD_ORDER.length : index;
}

function splitName(full: string): { firstName?: string; lastName?: string } {
  const parts = full.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return {};
  if (parts.length === 1) return { firstName: parts[0] };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
}

function placeName(raw: string): string {
  const slug = slugify(raw);
  if (CITY_NAMES[slug]) return CITY_NAMES[slug];
  if (COMMUNITY_NAMES[slug]) return COMMUNITY_NAMES[slug];
  if (/[A-Z]/.test(raw) || /\s/.test(raw)) return raw.trim();
  return humanize(slug);
}

function humanize(slug: string): string {
  const small = new Set(['at', 'of', 'the', 'and']);
  return slug
    .split('-')
    .filter(Boolean)
    .map((word, index) => {
      if (index > 0 && small.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function pageUrlFor(fields: Record<string, unknown>, pagePath: string): string {
  const explicit = firstText(fields, ['pageUrl', 'page_url', 'page-url']);
  if (isSitePageUrl(explicit)) return explicit.trim();
  return fullPageUrl(pagePath || explicit);
}

function pageTitleFor(fields: Record<string, unknown>): string {
  return firstText(fields, ['pageTitle', 'page_title', 'page-title']);
}

function isSitePageUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' && url.hostname === 'danshelhamerhomes.com';
  } catch {
    return false;
  }
}

function fullPageUrl(pagePath: string): string {
  const raw = pagePath.trim();
  if (!raw) return '';
  if (isSitePageUrl(raw)) return raw;
  if (raw.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(raw)) return '';
  const path = raw.startsWith('/') ? raw : `/${raw}`;
  return `${FUB_SITE_ORIGIN}${path}`;
}

function firstText(fields: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const values = textList(fields[key], false);
    if (values.length > 0) return values.join(', ');
  }
  return '';
}

function listField(fields: Record<string, unknown>, key: string): string[] {
  return textList(fields[key], MULTI_FIELDS.has(key) || key === 'cities' || key === 'areas');
}

function textList(value: unknown, splitCommas: boolean): string[] {
  if (Array.isArray(value)) return value.flatMap((item) => textList(item, splitCommas));
  if (typeof value === 'number' || typeof value === 'boolean') return textList(String(value), splitCommas);
  if (typeof value !== 'string') return [];
  const trimmed = value.trim();
  if (!trimmed) return [];
  if (!splitCommas) return [trimmed];
  return trimmed
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
}

function unique(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    if (!value || seen.has(value)) continue;
    seen.add(value);
    result.push(value);
  }
  return result;
}
