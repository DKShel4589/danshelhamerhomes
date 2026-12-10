import type { CommunityGuide } from './types';

const builder = 'https://www.drhorton.com/arizona/phoenix/apache-junction/radiance-at-superstition-vistas';
const brookfield = 'https://superstition-vistas.brookfieldresidential.com/';
const svcfd1 = 'https://www.apachejunctionaz.gov/1041/SVCFD-1-Radiance';
const auctionMpc = 'https://www.apachejunctionaz.gov/DocumentCenter/View/25050/1-Auction-Property-MPC-Plan';
const ajusd = 'https://www.ajusd.org/';

export const radianceAtSuperstitionVistas: CommunityGuide = {
  slug: 'radiance-at-superstition-vistas',
  name: 'Radiance at Superstition Vistas',
  cityName: 'Apache Junction',
  citySlug: 'apache-junction',
  cityCrumbLinks: true,
  h1: 'Radiance at Superstition Vistas, Apache Junction',
  title: 'Radiance at Superstition Vistas, Apache Junction | Dan Shelhamer',
  description:
    'A sourced guide to Radiance at Superstition Vistas in Apache Junction: location next to Blossom Rock, D.R. Horton, amenities, and what to confirm. No prices.',
  intro:
    'Radiance at Superstition Vistas is a D.R. Horton community in Apache Junction, next to Blossom Rock, on land the Arizona State Land Department auctioned in 2020. This page sticks to what the builder and the city publish. It does not include prices, sales counts, or a market table.',
  cardText: 'D.R. Horton community next to Blossom Rock on the Superstition Vistas auction parcel.',
  postalCode: '85120',
  streetAddress: '9648 S Caballo Drive',
  officialUrl: builder,
  verifiedLabel: 'December 10, 2026',
  verifiedIso: '2026-12-10',
  fromDan: 'I live in Eastmark in Mesa, a short drive from Blossom Rock.',
  quickFacts: [
    {
      label: 'Location',
      value:
        'Apache Junction, AZ 85120. The builder places the sales office at 9648 S Caballo Drive and describes the community as near Ironwood Drive and Ray Avenue, at the edge of Mesa.',
    },
    {
      label: 'Builder',
      value: 'D.R. Horton, the builder named on the Radiance community page.',
    },
    {
      label: 'Next door',
      value: 'Blossom Rock, the Brookfield Residential community on the same Superstition Vistas parcel.',
    },
    {
      label: 'District',
      value:
        'The City of Apache Junction page for Superstition Vistas Community Facilities District No. 1 is the Radiance district page.',
    },
  ],
  sections: [
    {
      id: 'overview',
      jump: 'Overview',
      title: 'Where Radiance sits',
      blocks: [
        {
          kind: 'p',
          text: 'D.R. Horton describes Radiance at Superstition Vistas as a new-home community at the edge of Mesa in Apache Junction, near Ironwood Drive and Ray Avenue, with the Superstition Mountains behind it. The sales office address on that page is 9648 S Caballo Drive, Apache Junction, AZ 85120.',
        },
        {
          kind: 'p',
          text: "Brookfield Residential's Superstition Vistas page says Radiance (D.R. Horton) and [Blossom Rock](/communities/blossom-rock/) (Brookfield) are the first two communities on a 2,783-acre parcel in Apache Junction, close to the eastern Mesa border. The city's August 30, 2021 master plan for the auction property says the Arizona State Land Department auctioned that parcel on November 4, 2020, and D.R. Horton was the winning bidder. The same plan places the parcel south of Elliot Road, west of Meridian Road, east of Idaho Road, and north of Ray Road.",
        },
        {
          kind: 'note',
          text: 'Radiance sits next to Blossom Rock. Boundaries and subdivision names can overlap in listings. Confirm which community and which HOA a home is in before you treat a listing as one or the other. The [Apache Junction](/communities/apache-junction/) page is the city overview.',
        },
      ],
    },
    {
      id: 'builder',
      jump: 'Builder',
      title: 'Who is building',
      blocks: [
        {
          kind: 'p',
          text: 'D.R. Horton is the builder named on its own Radiance community page and on the Brookfield Superstition Vistas page. The D.R. Horton page describes one- and two-story plans, 3 to 5 bedrooms, and about 1,330 to 2,487 square feet. Those are the builder\'s plan sizes, not sold prices. I am not publishing prices or a count of homes for sale. I am not listing any other builder, because those two pages do not name one.',
        },
        {
          kind: 'note',
          text: 'What to confirm: which builder and which collection a specific homesite belongs to, and that the lot is in Radiance rather than Blossom Rock.',
        },
      ],
    },
    {
      id: 'amenities',
      jump: 'Amenities',
      title: 'Amenities',
      blocks: [
        {
          kind: 'p',
          text: 'D.R. Horton\'s community page describes a pool, splash pad, fire pits, parks, playgrounds, walking trails, a fitness center, and a clubhouse. The amenity list on that page also names a basketball court and cornhole. That is the builder\'s description of what the community includes. It does not say which pieces are open today, or whether they are for residents only.',
        },
        {
          kind: 'note',
          text: 'What to confirm: which amenities are open, the hours, and who is allowed to use them. Do not assume a model-home visit includes the pool or the clubhouse.',
        },
      ],
    },
    {
      id: 'hoa',
      jump: 'HOA',
      title: 'HOA and the facilities district',
      blocks: [
        {
          kind: 'p',
          text: 'The D.R. Horton community page I checked does not publish an HOA name or a monthly assessment. I am not guessing a fee.',
        },
        {
          kind: 'p',
          text: 'The City of Apache Junction maintains a page for Superstition Vistas Community Facilities District No. 1 and titles that district for Radiance. The city says the district was established October 5, 2021, that the City Council is the board, and that the city has no liability for the district\'s debt. The district can levy taxes and assessments on property inside it. Blossom Rock is the city\'s District No. 2, which is a different district.',
        },
        {
          kind: 'note',
          text: 'What to confirm: the HOA, the current dues, any sub-association, and the community facilities district line on the tax bill for that lot. A Blossom Rock fee schedule does not apply to a Radiance home.',
        },
      ],
    },
    {
      id: 'schools',
      jump: 'Schools',
      title: 'Schools',
      blocks: [
        {
          kind: 'p',
          text: 'D.R. Horton lists nearby schools on the Radiance page, with distances: Desert Vista Elementary School, American Leadership Academy Mesa, Cactus Canyon Junior High School, Apache Junction High School, and American Leadership Applied Technologies. That list is the builder\'s "nearby" list. It is not a school assignment.',
        },
        {
          kind: 'p',
          text: 'Apache Junction Unified School District is the district the Blossom Rock developer cites for Blossom Rock, next door. I am not stating that every Radiance address is in that district. Charter schools on the builder\'s list, including American Leadership Academy, are not automatic assignments either.',
        },
        {
          kind: 'note',
          text: 'What to confirm: the district and the assigned schools for the exact address, using the district boundary tools. Ask the charter directly if you want a charter seat.',
        },
      ],
    },
    {
      id: 'homes',
      jump: 'Homes',
      title: 'Homes for sale',
      showHousingForms: true,
      blocks: [
        {
          kind: 'p',
          text: 'Live MLS search coming soon. I am not publishing listing counts or prices for Radiance on this page.',
        },
        {
          kind: 'p',
          text: 'If you tell me the streets or the floor plan you care about, I will send a dated pull of active listings, pending sales, and recent solds. Use the forms below, or the [home search form](/property-search/) for a wider search. For a sale, start at [sell](/sell/) or [cash offer](/cash-offer/).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Where is Radiance at Superstition Vistas?',
      answer:
        'It is in Apache Junction, next to Blossom Rock, on the Superstition Vistas land the Arizona State Land Department auctioned in 2020. D.R. Horton places the sales office at 9648 S Caballo Drive, Apache Junction, AZ 85120, near Ironwood Drive and Ray Avenue.',
    },
    {
      question: 'Who builds homes in Radiance?',
      answer:
        'D.R. Horton. That is the builder on the Radiance community page and the builder named for Radiance on the Brookfield Superstition Vistas page. Those pages do not name a second builder.',
    },
    {
      question: 'Is Radiance the same community as Blossom Rock?',
      answer:
        'No. They are the two communities on the same auction parcel. Blossom Rock is Brookfield Residential. Radiance is D.R. Horton. Listing names can overlap, so confirm the community and the HOA for the specific home.',
    },
    {
      question: 'Which school district serves Radiance?',
      answer:
        'Confirm it for the address. D.R. Horton lists nearby schools, including Apache Junction High School, but that list is not an assignment. Apache Junction Unified School District is the district cited for neighboring Blossom Rock. Do not assume the same assignment for every Radiance lot.',
    },
    {
      question: 'Does Radiance have an HOA?',
      answer:
        'I did not find a published HOA fee on the D.R. Horton community page as of December 10, 2026, so I am not stating a number. The City of Apache Junction does publish a page for Superstition Vistas Community Facilities District No. 1 and identifies that district with Radiance. Confirm both the HOA and the district tax for the lot.',
    },
  ],
  sources: [
    { label: 'D.R. Horton, Radiance at Superstition Vistas', url: builder },
    { label: 'Brookfield Residential, Superstition Vistas', url: brookfield },
    { label: 'City of Apache Junction, auction property master plan', url: auctionMpc },
    { label: 'City of Apache Junction, SVCFD No. 1 (Radiance)', url: svcfd1 },
    { label: 'Apache Junction Unified School District', url: ajusd },
    { label: 'Blossom Rock guide', url: '/communities/blossom-rock/' },
  ],
  related: [
    { href: '/communities/apache-junction/', label: 'Apache Junction' },
    { href: '/communities/blossom-rock/', label: 'Blossom Rock' },
    { href: '/communities/eastmark/', label: 'Eastmark' },
    { href: '/new-construction/', label: 'New construction' },
    { href: '/property-search/', label: 'Home search' },
  ],
};
