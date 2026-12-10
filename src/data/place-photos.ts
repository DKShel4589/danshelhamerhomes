import cliffs from '../assets/photos/communities/superstition-dutchman.jpg';
import trail from '../assets/photos/buy/lost-dutchman.jpg';
import type { ImageMetadata } from 'astro';

export type PlacePhoto = {
  src: ImageMetadata;
  alt: string;
  credit: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

/** Superstition Mountains from Lost Dutchman State Park, north of Apache Junction. */
export const superstitionCliffs: PlacePhoto = {
  src: cliffs,
  alt: 'The Superstition Mountains from Lost Dutchman State Park, north of Apache Junction, Arizona. Not a home for sale.',
  credit: 'Beyond My Ken',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:2021_Superstition_Mountains_from_Lost_Dutchman_State_Park_2.jpg',
};

/** Trail at the same park, with the mountains behind a saguaro. */
export const superstitionTrail: PlacePhoto = {
  src: trail,
  alt: 'A trail and saguaro at Lost Dutchman State Park, with the Superstition Mountains behind. Not a home for sale.',
  credit: 'dconvertini',
  license: 'CC BY-SA 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lost_Dutchman_State_Park,_Arizona,_USA_5-2024_21.jpg',
};

export const guideHeroes: Record<string, PlacePhoto> = {
  'blossom-rock': superstitionTrail,
  'radiance-at-superstition-vistas': superstitionCliffs,
};

export const communityCardPhotos: Record<string, PlacePhoto> = {
  '/communities/blossom-rock/': superstitionTrail,
  '/communities/radiance-at-superstition-vistas/': superstitionCliffs,
};
