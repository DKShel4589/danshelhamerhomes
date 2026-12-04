import desertEvening from '../assets/photos/desert-evening.jpg';
import everyday from '../assets/photos/everyday.jpg';
import hero from '../assets/photos/hero.jpg';
import interior from '../assets/photos/interior.jpg';
import kitchen from '../assets/photos/kitchen.jpg';
import living from '../assets/photos/living.jpg';
import modernDusk from '../assets/photos/modern-dusk.jpg';
import ranch from '../assets/photos/ranch.jpg';

export const photos = {
  hero,
  desertEvening,
  interior,
  living,
  everyday,
  ranch,
  modernDusk,
  kitchen,
};

const communityOrder = [hero, desertEvening, everyday, ranch, modernDusk, living, interior, kitchen];

export function communityPhoto(order: number) {
  const index = (Math.max(order, 1) - 1) % communityOrder.length;
  return communityOrder[index];
}
