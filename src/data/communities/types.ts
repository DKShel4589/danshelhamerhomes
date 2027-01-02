import type { SizeRange } from './format';

export type MarketRow = {
  propertyType: string;
  closedSales: number;
  medianSoldPrice: number;
  soldPriceMin: number;
  soldPriceMax: number;
  medianPricePerSqFt: number | null;
  /** Appended after the formatted price per square foot, for example " (townhouse)". */
  pricePerSqFtSuffix?: string;
  medianDaysOnMarket: number | null;
  daysSuffix?: string;
  activeListings: number;
};

export type MarketSnapshot = {
  /** Paragraph above the table. */
  scope: string;
  rows: MarketRow[];
  sizes: SizeRange[];
  /** Sentences after the size lines and before the required ARMLS source line. */
  notes: string[];
  /** Date used in the snapshot heading and active-listings column. Defaults to the shared last-verified label. */
  asOfLabel?: string;
  /** Table caption. Defaults to the shared closed-sales window. */
  closedSalesCaption?: string;
  /** Required ARMLS attribution. Defaults to the shared December line. */
  sourceLine?: string;
};

export type QuickFact = {
  label: string;
  value: string;
};

export type Block =
  | { kind: 'h3'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { kind: 'note'; text: string }
  | { kind: 'market' };

export type Favorite = {
  name: string;
  kind: string;
  address: string;
  url: string;
  note: string;
  locality?: string;
  /** schema.org type for the favorites list. Defaults to Place. */
  schemaType?: string;
};

export type CommunityEvent = {
  name: string;
  /** Visible heading when it should differ from the event name. */
  heading?: string;
  when: string;
  where: string;
  cost: string;
  detail: string;
  url: string;
  /** Extra official links, rendered after the primary link. */
  links?: { label: string; url: string }[];
  /** Set only for a single verified occurrence that should become an Event node. */
  startDate?: string;
  endDate?: string;
  organizer?: string;
  organizerUrl?: string;
  isFree?: boolean;
  offerPrice?: string;
  schemaDescription?: string;
  streetAddress?: string;
  locality?: string;
  postalCode?: string;
};

export type GuideSection = {
  id: string;
  jump: string;
  title: string;
  blocks: Block[];
  favorites?: Favorite[];
  events?: CommunityEvent[];
  showHousingForms?: boolean;
  showWeekendForm?: boolean;
};

export type Faq = {
  question: string;
  /** Visible answer. Markdown links render as links. */
  answer: string;
  /** Plain-text FAQPage answer when it should differ from the visible answer. */
  schemaAnswer?: string;
};

export type SourceLink = {
  label: string;
  /** Omit when the source has no public URL. */
  url?: string;
};

export type CommunityGuide = {
  slug: string;
  name: string;
  cityName: string;
  citySlug: string;
  /** Mesa links to /communities/mesa/. Other city names stay plain text. */
  cityCrumbLinks: boolean;
  h1: string;
  title: string;
  description: string;
  intro: string;
  /** One factual line for the communities index card. */
  cardText: string;
  postalCode: string;
  streetAddress?: string;
  officialUrl: string;
  quickFacts: QuickFact[];
  sections: GuideSection[];
  faqs: Faq[];
  sources: SourceLink[];
  /** Omit when the page has no ARMLS snapshot. */
  market?: MarketSnapshot;
  /** First-person note. The page renders nothing until this is set. */
  fromDan?: string;
  /** Overrides the shared "last verified" line when a guide was checked on a different date. */
  verifiedLabel?: string;
  verifiedIso?: string;
  related: { href: string; label: string }[];
  /** Closing disclosure from the page copy, shown after sources. */
  disclosure?: string;
};
