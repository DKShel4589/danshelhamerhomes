import { apacheJunction } from './apache-junction';
import { chandler } from './chandler';
import { gilbert } from './gilbert';
import { goodyear } from './goodyear';
import { paradiseValley } from './paradise-valley';
import { phoenix } from './phoenix';
import { queenCreek } from './queen-creek';
import { sanTanValley } from './san-tan-valley';
import { scottsdale } from './scottsdale';
import { surprise } from './surprise';
import { tempe } from './tempe';
import type { CityHub } from './types';

export type { CityHub } from './types';

/** City hubs that replace the short city page. */
export const cityHubs: Record<string, CityHub> = {
  'apache-junction': apacheJunction,
  chandler,
  gilbert,
  goodyear,
  'paradise-valley': paradiseValley,
  phoenix,
  'queen-creek': queenCreek,
  'san-tan-valley': sanTanValley,
  scottsdale,
  surprise,
  tempe,
};

export function cityHubFor(slug: string): CityHub | undefined {
  return cityHubs[slug];
}
