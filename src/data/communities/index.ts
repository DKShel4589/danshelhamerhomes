import { cities } from '../site';
import { agritopia } from './agritopia';
import { blossomRock } from './blossom-rock';
import { cadenceAtGateway } from './cadence-at-gateway';
import { eastmark } from './eastmark';
import { fultonRanch } from './fulton-ranch';
import { harvestQueenCreek } from './harvest-queen-creek';
import { ocotillo } from './ocotillo';
import { lasSendas } from './las-sendas';
import { mountainBridge } from './mountain-bridge';
import { powerRanch } from './power-ranch';
import { radianceAtSuperstitionVistas } from './radiance-at-superstition-vistas';
import type { CommunityGuide } from './types';

export type { CommunityGuide } from './types';
export { ARMLS_SOURCE_LINE } from './format';

/** Published community guides. City names stay reserved for city pages. */
export const communityGuides: CommunityGuide[] = [
  eastmark,
  lasSendas,
  mountainBridge,
  cadenceAtGateway,
  agritopia,
  powerRanch,
  harvestQueenCreek,
  blossomRock,
  radianceAtSuperstitionVistas,
  ocotillo,
  fultonRanch,
];

const citySlugs = new Set(cities.map((city) => city.slug));

for (const guide of communityGuides) {
  if (citySlugs.has(guide.slug)) {
    throw new Error(`Community slug "${guide.slug}" is reserved for a city page.`);
  }
}

const slugs = communityGuides.map((guide) => guide.slug);
if (new Set(slugs).size !== slugs.length) {
  throw new Error('Community slugs must be unique.');
}

export const communityGroups: { name: string; href?: string; guides: CommunityGuide[] }[] = [
  {
    name: 'Mesa',
    href: '/communities/mesa/',
    guides: communityGuides.filter((guide) => guide.citySlug === 'mesa'),
  },
  {
    name: 'Gilbert',
    guides: communityGuides.filter((guide) => guide.citySlug === 'gilbert'),
  },
  {
    name: 'Chandler',
    href: '/communities/chandler/',
    guides: communityGuides.filter((guide) => guide.citySlug === 'chandler'),
  },
  {
    name: 'Queen Creek',
    href: '/communities/queen-creek/',
    guides: communityGuides.filter((guide) => guide.citySlug === 'queen-creek'),
  },
  {
    name: 'Apache Junction',
    guides: communityGuides.filter((guide) => guide.citySlug === 'apache-junction'),
  },
];

export function guidesForCity(citySlug: string): CommunityGuide[] {
  return communityGuides.filter((guide) => guide.citySlug === citySlug);
}
