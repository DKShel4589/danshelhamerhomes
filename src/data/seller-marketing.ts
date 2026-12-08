import type { ImageMetadata } from 'astro';
import interior from '../assets/photos/interior.jpg';
import kitchen from '../assets/photos/kitchen.jpg';
import living from '../assets/photos/living.jpg';
import attainable from '../assets/photos/attainable.jpg';
import ahwatukee from '../assets/photos/sell/ahwatukee-aerial.jpg';
import gilbert from '../assets/photos/sell/gilbert-afternoon.jpg';

export type SellerMarketingItem = {
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  imagePosition?: string;
};

/**
 * Services Dan actually offers on a listing.
 * Photographs are examples. None of them is a listing.
 */
export const sellerMarketing: SellerMarketingItem[] = [
  {
    title: 'Professional photography',
    text: 'Still photos that show the rooms, the light, and the lot. Buyers decide whether to visit from these.',
    image: living,
    alt: 'Example photograph of an open living room and kitchen. Not a listing.',
    imagePosition: 'center',
  },
  {
    title: 'Aerial and drone photography',
    text: 'A drone pass when the lot, the view, or the surrounding streets are part of the story.',
    image: ahwatukee,
    alt: 'Aerial photograph of homes in Ahwatukee with South Mountain beyond. Example photograph, not a listing.',
    imagePosition: '28% 42%',
  },
  {
    title: 'Video',
    text: 'A video tour when walking the house on a screen will help a buyer understand it before they ask to see it.',
    image: interior,
    alt: 'Example photograph of a furnished living room. Not a listing.',
    imagePosition: 'center',
  },
  {
    title: 'A Coming Soon period',
    text: 'A short preview before the wider launch, when that timing gives the home a cleaner start.',
    image: kitchen,
    alt: 'Example photograph of a modern house exterior. Not a listing.',
    imagePosition: 'center',
  },
  {
    title: 'Open houses, when you want them',
    text: 'An open house is a choice. We hold one when it fits the plan and your calendar, and we skip it when it does not.',
    image: attainable,
    alt: 'Example photograph of an everyday living room. Not a listing.',
    imagePosition: 'center',
  },
  {
    title: 'Targeted online exposure',
    text: 'The listing is placed where buyers in this price range are already looking, not only on a sign in the yard.',
    image: gilbert,
    alt: 'Afternoon view across Gilbert, Arizona, toward the mountains. Example photograph, not a listing.',
    imagePosition: 'center 45%',
  },
];
