export type SourceLink = {
  label: string;
  url: string;
};

export type CityStat = {
  label: string;
  value: string;
  sources: SourceLink[];
  /** Large figure. When set, the card shows this instead of parsing the value. */
  figure?: string;
  /** Line under the figure. When figure is set, this is the line that prints. */
  support?: string;
};

export type CityTopic = {
  title: string;
  paragraphs: string[];
  confirm: string;
  sources: SourceLink[];
};

export type CityGuideCard = {
  name: string;
  href: string;
  hook: string;
};

export type CityGuideGroup = {
  name: string;
  guides: CityGuideCard[];
};

export type CityArea = {
  name: string;
  text: string;
  sources: SourceLink[];
};

export type CityFaq = {
  question: string;
  answer: string;
};

/** Buyer, seller, or investor notes. Facts in the paragraphs need a public source on the page. */
export type CityAudience = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type CityNeighborhoodSocial = {
  title: string;
  paragraphs: string[];
  list?: string[];
  closing?: string;
};

export type CityNeighborhood = {
  id: string;
  name: string;
  kicker: string;
  paragraphs: string[];
  /** Paragraphs after an optional social block and before the source links. */
  after?: string[];
  confirm: string;
  sources: SourceLink[];
  /** Optional block after the body copy and before any closing paragraphs. */
  social?: CityNeighborhoodSocial;
};

export type CityHub = {
  slug: string;
  name: string;
  title: string;
  description: string;
  /** First-person intro paragraphs. */
  intro: string[];
  updatedLabel: string;
  stats: CityStat[];
  topics: CityTopic[];
  guideGroups: CityGuideGroup[];
  history: { paragraphs: string[]; sources: SourceLink[] };
  areas: CityArea[];
  faqs: CityFaq[];
  /** Optional selling and investing notes. Omit on hubs that do not have them. */
  audiences?: CityAudience[];
  /** Neighborhood blocks on the city page. Omit when the hub has none. */
  neighborhoods?: CityNeighborhood[];
  /** Quiet source list at the bottom. Omit when sources stay on each card only. */
  bibliography?: SourceLink[];
  /** Other city hub pages. Pros/cons and cost-of-living pages are not linked until they exist. */
  otherCities: { name: string; href: string }[];
  /** Sourced fields for Place/City JSON-LD. Omit anything that is not on the page. */
  place: {
    foundingDate?: string;
    containedIn?: string[];
  };
};
