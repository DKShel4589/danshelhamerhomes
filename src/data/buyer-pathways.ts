import type { ImageMetadata } from 'astro';
import agritopiaFarm from '../assets/photos/buy/agritopia-farm.jpg';
import northMesa from '../assets/photos/buy/north-mesa-usery.jpg';
import passMountain from '../assets/photos/buy/pass-mountain-usery.jpg';
import phoenixSunset from '../assets/photos/buy/phoenix-sunset.jpg';
import saguaroSunrise from '../assets/photos/buy/saguaro-sunrise.jpg';
import stucco from '../assets/photos/stucco.jpg';

export type BuyerPathway = {
  /** Analytics slug. Lowercase, hyphenated. */
  slug: string;
  title: string;
  text: string;
  href: string;
  linkLabel: string;
  image: ImageMetadata;
  alt: string;
  imagePosition?: string;
};

export const buyerPathways: BuyerPathway[] = [
  {
    slug: 'first-time',
    title: 'First-Time Homebuyers',
    text: 'The sequence is simpler than it looks: a range you can live with, a clear list of what the home has to do, and a contract you understand before you sign.',
    href: '#buying-process',
    linkLabel: 'See how a purchase moves',
    image: stucco,
    alt: 'A white stucco house in a dry Arizona landscape.',
    imagePosition: 'center',
  },
  {
    slug: 'new-construction',
    title: 'New Construction',
    text: 'A builder contract is different from a resale. I will read the incentives in that paperwork with you and compare them with homes that are already built.',
    href: '/new-construction/',
    linkLabel: 'Read the new construction guide',
    image: phoenixSunset,
    alt: 'A saguaro in silhouette at sunset in Phoenix.',
    imagePosition: 'center 60%',
  },
  {
    slug: 'move-up',
    title: 'Move-Up Buyers',
    text: 'Buying the next home while selling the current one takes a sequence. We can look at a listing plan, or compare it with a direct cash sale, before you choose.',
    href: '/sell/',
    linkLabel: 'Plan the sale and the purchase',
    image: northMesa,
    alt: 'Looking east from Scottsdale toward north Mesa and the Usery Mountains.',
    imagePosition: 'center 72%',
  },
  {
    slug: 'relocating',
    title: 'Relocating to Arizona',
    text: 'If you are moving to the Valley, the first job is narrowing cities and daily life. Tell me how you want a week to feel, and I will send homes that match.',
    href: '/communities/',
    linkLabel: 'Explore Greater Phoenix',
    image: saguaroSunrise,
    alt: 'An old saguaro at sunrise in a desert preserve near Phoenix.',
    imagePosition: 'center 45%',
  },
  {
    slug: 'downsizing',
    title: 'Downsizing & Active Adult',
    text: 'A smaller home, a single-level plan, or a different set of amenities can be the right move. Age rules, if a community has them, come from its documents.',
    href: '#home-search',
    linkLabel: 'Tell me what should change',
    image: passMountain,
    alt: 'Pass Mountain in Usery Mountain Regional Park near Mesa, under an evening sky.',
    imagePosition: 'center',
  },
  {
    slug: 'investors',
    title: 'Real Estate Investors',
    text: 'Rent, expenses, and what you would do with the property come before the showing. I look at a house as a place to live and as a financial decision.',
    href: '/invest/',
    linkLabel: 'Start an investor conversation',
    image: agritopiaFarm,
    alt: 'Tractors parked at the urban farm in Agritopia, Gilbert.',
    imagePosition: 'center',
  },
];
