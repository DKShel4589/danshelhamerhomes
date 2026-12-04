import type { ImageMetadata } from 'astro';
import cottage from '../assets/photos/cottage.jpg';
import desert from '../assets/photos/desert-modern.jpg';
import exterior from '../assets/photos/exterior.jpg';
import hero from '../assets/photos/hero.jpg';
import interior from '../assets/photos/interior.jpg';
import suburban from '../assets/photos/suburban.jpg';

export const photos = {
  hero,
  exterior,
  interior,
  desert,
  suburban,
  cottage,
};

const communityPhotoOrder: ImageMetadata[] = [exterior, suburban, cottage, desert, hero, interior];

export function communityPhoto(order: number): ImageMetadata {
  const index = (Math.max(order, 1) - 1) % communityPhotoOrder.length;
  return communityPhotoOrder[index];
}
