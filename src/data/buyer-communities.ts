import type { ImageMetadata } from 'astro';
import agritopiaFarm from '../assets/photos/buy/agritopia-farm.jpg';
import lostDutchman from '../assets/photos/buy/lost-dutchman.jpg';
import northMesa from '../assets/photos/buy/north-mesa-usery.jpg';
import passMountain from '../assets/photos/buy/pass-mountain-usery.jpg';
import phoenixSunset from '../assets/photos/buy/phoenix-sunset.jpg';
import queenCreekOlives from '../assets/photos/buy/queen-creek-olives.jpg';
import { agritopia } from './communities/agritopia';
import { blossomRock } from './communities/blossom-rock';
import { cadenceAtGateway } from './communities/cadence-at-gateway';
import { eastmark } from './communities/eastmark';
import { harvestQueenCreek } from './communities/harvest-queen-creek';
import { lasSendas } from './communities/las-sendas';

export type BuyerCommunityCard = {
  name: string;
  href: string;
  place: string;
  summary: string;
  image: ImageMetadata;
  /** Describes the photograph. It does not claim the picture is a home for sale. */
  alt: string;
  imagePosition?: string;
};

export const buyerCommunities: BuyerCommunityCard[] = [
  {
    name: eastmark.name,
    href: `/communities/${eastmark.slug}/`,
    place: eastmark.cityName,
    summary: eastmark.cardText,
    image: lostDutchman,
    alt: 'A desert trail and a saguaro at Lost Dutchman State Park, with the Superstition Mountains behind.',
    imagePosition: 'center 60%',
  },
  {
    name: lasSendas.name,
    href: `/communities/${lasSendas.slug}/`,
    place: lasSendas.cityName,
    summary: lasSendas.cardText,
    image: passMountain,
    alt: 'Pass Mountain in Usery Mountain Regional Park near Mesa, under an evening sky.',
    imagePosition: 'center',
  },
  {
    name: cadenceAtGateway.name,
    href: `/communities/${cadenceAtGateway.slug}/`,
    place: cadenceAtGateway.cityName,
    summary: cadenceAtGateway.cardText,
    image: phoenixSunset,
    alt: 'A saguaro in silhouette at sunset in Phoenix.',
    imagePosition: 'center 60%',
  },
  {
    name: agritopia.name,
    href: `/communities/${agritopia.slug}/`,
    place: agritopia.cityName,
    summary: agritopia.cardText,
    image: agritopiaFarm,
    alt: 'Tractors parked at the urban farm in Agritopia, Gilbert.',
    imagePosition: 'center',
  },
  {
    name: harvestQueenCreek.name,
    href: `/communities/${harvestQueenCreek.slug}/`,
    place: harvestQueenCreek.cityName,
    summary: harvestQueenCreek.cardText,
    image: queenCreekOlives,
    alt: 'Olive trees at the Queen Creek Olive Mill, with the San Tan Mountains behind them.',
    imagePosition: 'center 55%',
  },
  {
    name: blossomRock.name,
    href: `/communities/${blossomRock.slug}/`,
    place: blossomRock.cityName,
    summary: blossomRock.cardText,
    image: lostDutchman,
    alt: 'A desert trail and a saguaro at Lost Dutchman State Park, with the Superstition Mountains behind.',
    imagePosition: 'center 62%',
  },
  {
    name: 'Mesa',
    href: '/communities/mesa/',
    place: 'East Valley',
    summary: 'Eastmark, Las Sendas, and Cadence at Gateway are the Mesa communities with guides here.',
    image: northMesa,
    alt: 'Looking east from Scottsdale toward north Mesa and the Usery Mountains.',
    imagePosition: 'center 72%',
  },
];
