import attainable from '../assets/photos/attainable.jpg';
import hero from '../assets/photos/hero.jpg';
import interior from '../assets/photos/interior.jpg';
import kitchen from '../assets/photos/kitchen.jpg';
import living from '../assets/photos/living.jpg';
import stucco from '../assets/photos/stucco.jpg';

export const photos = {
  hero,
  stucco,
  attainable,
  interior,
  living,
  kitchen,
};

const communityOrder = [hero, stucco, living, interior, kitchen, attainable];

export function communityPhoto(order: number) {
  const index = (Math.max(order, 1) - 1) % communityOrder.length;
  return communityOrder[index];
}
