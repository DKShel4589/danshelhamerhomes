import cliffs from '../assets/photos/communities/superstition-dutchman.jpg';
import blossomDutch from '../assets/photos/communities/blossom-dutch-aerial.jpg';
import blossomEntrance from '../assets/photos/communities/blossom-entrance.jpg';
import radianceMonument from '../assets/photos/communities/radiance-monument.jpg';
import queenCreekHall from '../assets/photos/communities/queen-creek-town-hall.jpg';
import encanterraClub from '../assets/photos/communities/encanterra-la-casa.jpg';
import type { ImageMetadata } from 'astro';

export type PlacePhoto = {
  src: ImageMetadata;
  alt: string;
  /** Visible credit, for example "Beyond My Ken" or "Brookfield Residential, blossomrock.com". */
  credit: string;
  /** commons keeps the license line. builder is a copyrighted builder photo, permission pending. */
  creditKind: 'commons' | 'builder';
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

/** Superstition Mountains from Lost Dutchman State Park, north of Apache Junction. City hero only. */
export const superstitionCliffs: PlacePhoto = {
  src: cliffs,
  alt: 'The Superstition Mountains from Lost Dutchman State Park, north of Apache Junction, Arizona. Not a home for sale.',
  credit: 'Beyond My Ken',
  creditKind: 'commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:2021_Superstition_Mountains_from_Lost_Dutchman_State_Park_2.jpg',
};

export const blossomClubhouse: PlacePhoto = {
  src: blossomDutch,
  alt: 'Aerial of The Dutch clubhouse, pool, and lake at Blossom Rock in Apache Junction. Builder photo, not a listing.',
  credit: 'Brookfield Residential, blossomrock.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl: 'https://www.blossomrock.com/',
};

export const blossomEntry: PlacePhoto = {
  src: blossomEntrance,
  alt: 'Blossom Rock entry monument in Apache Junction, with the Superstition Mountains behind it. Builder photo, not a listing.',
  credit: 'Brookfield Residential, blossomrock.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl: 'https://www.blossomrock.com/',
};

export const radianceEntry: PlacePhoto = {
  src: radianceMonument,
  alt: 'Radiance entry monument with the community streetscape and mountains behind it. Builder photo, not a listing.',
  credit: 'D.R. Horton, drhorton.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl: 'https://www.drhorton.com/arizona/phoenix/apache-junction/radiance-at-superstition-vistas',
};

export const guideHeroes: Record<string, PlacePhoto> = {
  'blossom-rock': blossomClubhouse,
  'radiance-at-superstition-vistas': radianceEntry,
};

export const communityCardPhotos: Record<string, PlacePhoto> = {
  '/communities/blossom-rock/': blossomEntry,
  '/communities/radiance-at-superstition-vistas/': radianceEntry,
};

/** Queen Creek Historic Town Hall. City hero only. */
export const queenCreekTownHall: PlacePhoto = {
  src: queenCreekHall,
  alt: 'Queen Creek Historic Town Hall at 22350 South Ellsworth Road in Queen Creek, Arizona. Not a home for sale.',
  credit: 'Beyond My Ken',
  creditKind: 'commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  sourceUrl:
    'https://commons.wikimedia.org/wiki/File:2021_Queen_Creek_Historic_Town_Hall_from_east,_main_entrance.jpg',
};

/** La Casa club and golf course at Encanterra. Neighborhood photo only. */
export const encanterraLaCasa: PlacePhoto = {
  src: encanterraClub,
  alt: 'La Casa club and the golf course at Encanterra in Queen Creek, Arizona. Builder photo, not a listing.',
  credit: 'Shea Homes, sheahomes.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl:
    'https://www.sheahomes.com/new-homes/arizona/phoenix-area/queen-creek/encanterra-a-trilogy-resort-community',
};

export const cityHeroes: Record<string, PlacePhoto> = {
  'apache-junction': superstitionCliffs,
  'queen-creek': queenCreekTownHall,
};

export const neighborhoodPhotos: Record<string, PlacePhoto> = {
  encanterra: encanterraLaCasa,
};
