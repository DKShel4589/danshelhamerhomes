export type SourceLink = {
  label: string;
  url: string;
};

export type CityStat = {
  label: string;
  value: string;
  sources: SourceLink[];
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
  /** Other city hub pages. Pros/cons and cost-of-living pages are not linked until they exist. */
  otherCities: { name: string; href: string }[];
  /** Sourced fields for Place/City JSON-LD. Omit anything that is not on the page. */
  place: {
    foundingDate?: string;
    containedIn?: string[];
  };
};
