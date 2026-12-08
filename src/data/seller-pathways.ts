import type { ImageMetadata } from 'astro';
import attainable from '../assets/photos/attainable.jpg';
import interior from '../assets/photos/interior.jpg';
import living from '../assets/photos/living.jpg';
import stucco from '../assets/photos/stucco.jpg';
import camelback from '../assets/photos/buy/camelback-sunset.jpg';
import gilbert from '../assets/photos/sell/gilbert-afternoon.jpg';
import safari from '../assets/photos/sell/safari-drive-condos.jpg';

export type SellerPathway = {
  slug: string;
  title: string;
  text: string;
  href: string;
  linkLabel: string;
  image: ImageMetadata;
  alt: string;
  imagePosition?: string;
};

export const sellerPathways: SellerPathway[] = [
  {
    slug: 'upsizing',
    title: 'Upsizing',
    text: 'Selling this house to buy a larger one. We line up the sale and the purchase so the timing is a decision, not a surprise.',
    href: '/buy/',
    linkLabel: 'See the buying side',
    image: living,
    alt: 'Example photograph of an open living room and kitchen. Not a listing.',
    imagePosition: 'center',
  },
  {
    slug: 'downsizing',
    title: 'Downsizing',
    text: 'Moving to a smaller home and putting the equity to work. I do not give tax advice. I will price the sale and talk through the next house.',
    href: '#selling-report',
    linkLabel: 'Ask for a selling report',
    image: safari,
    alt: 'Safari Drive condominiums beside a canal in Scottsdale. Example photograph, not a listing.',
    imagePosition: 'center',
  },
  {
    slug: 'relocation',
    title: 'Relocation',
    text: 'Leaving the Valley, or selling here so you can move across it. The sale still needs a price, a date, and a plan.',
    href: '/communities/',
    linkLabel: 'Browse community guides',
    image: gilbert,
    alt: 'Afternoon view across Gilbert, Arizona, toward the mountains. Example photograph, not a listing.',
    imagePosition: 'center 45%',
  },
  {
    slug: 'inherited',
    title: 'Inherited or probate',
    text: 'Who can sign depends on the title and on whether a probate case is open. I handle the sale with that person. I am not an attorney, and this is not legal advice.',
    href: '#selling-report',
    linkLabel: 'Ask for a selling report',
    image: stucco,
    alt: 'Example photograph of a white stucco house. Not a listing.',
    imagePosition: 'center',
  },
  {
    slug: 'divorce',
    title: 'Divorce',
    text: 'A sale during a divorce needs a clear price and a timeline both sides can see. I do not give legal advice. The sale follows what you and your attorneys decide.',
    href: '#selling-report',
    linkLabel: 'Ask for a selling report',
    image: interior,
    alt: 'Example photograph of a furnished living room. Not a listing.',
    imagePosition: 'center',
  },
  {
    slug: 'rental',
    title: 'Rental property',
    text: 'A rental is a sale of an investment. We look at the rent, the condition, and whether a listing or a cash sale fits. I do not give tax advice.',
    href: '#selling-report',
    linkLabel: 'Ask for a selling report',
    image: camelback,
    alt: 'A saguaro on Camelback Mountain at sunset, with homes in the Phoenix valley below. Example photograph, not a listing.',
    imagePosition: 'center 40%',
  },
  {
    slug: 'as-is',
    title: 'Selling as-is',
    text: 'You can list the home in its current condition, or ask what a cash purchase would look like. As-is does not remove the disclosures the contract requires.',
    href: '/cash-offer/',
    linkLabel: 'Read the cash offer page',
    image: attainable,
    alt: 'Example photograph of an everyday living room. Not a listing.',
    imagePosition: 'center',
  },
];
