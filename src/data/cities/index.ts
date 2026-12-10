import { apacheJunction } from './apache-junction';
import { queenCreek } from './queen-creek';
import type { CityHub } from './types';

export type { CityHub } from './types';

/** City hubs that replace the placeholder city page. Other cities stay on the placeholder template. */
export const cityHubs: Record<string, CityHub> = {
  'apache-junction': apacheJunction,
  'queen-creek': queenCreek,
};

export function cityHubFor(slug: string): CityHub | undefined {
  return cityHubs[slug];
}
