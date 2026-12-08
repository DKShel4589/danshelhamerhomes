/**
 * Smarter ways to buy.
 *
 * Evergreen cards explain a path and link to a page that already exists.
 * Drop a checked deal into `items` when a source, a date, and a link are real.
 * An empty `items` array publishes the explanation only.
 */
export type BuyerOpportunityItem = {
  title: string;
  detail: string;
  source: string;
  /** ISO date (YYYY-MM-DD) the item was checked. */
  verifiedDate: string;
  link: string;
};

export type BuyerOpportunity = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  href: string;
  linkLabel: string;
  /** Where the evergreen explanation comes from. */
  source: string;
  /** ISO date the evergreen explanation was reviewed. */
  verifiedDate: string;
  /** Public link for that source. */
  link: string;
  items: BuyerOpportunityItem[];
};

export const buyerOpportunities: BuyerOpportunity[] = [
  {
    slug: 'new-construction-incentives',
    title: 'New construction incentives',
    summary: 'Builder credits and preferred-lender offers, read from the current paperwork.',
    body: 'Builders sometimes offer money toward closing costs, design-center items, or a rate through their preferred lender. Those offers change by community and by week. I read them from the paperwork for that homesite, and I compare them with a loan you arrange on your own before treating a credit as savings. I keep a dated, sourced list of [Phoenix builder incentives](/new-construction/phoenix-builder-incentives/).',
    href: '/new-construction/',
    linkLabel: 'How I read a builder contract',
    source: 'Dan Shelhamer, new construction guide on this site',
    verifiedDate: '2026-12-08',
    link: '/new-construction/',
    items: [],
  },
  {
    slug: 'price-reductions',
    title: 'Recent price reductions',
    summary: 'A lower asking price is a reason to look again, not an automatic bargain.',
    body: 'When a seller reduces a price, they may be ready to negotiate. The first price may also have been off. I compare the new number with recent sales before we decide it is an opportunity. If you want me to watch a certain area, tell me in the form on this page.',
    href: '#home-search',
    linkLabel: 'Tell me where to look',
    source: 'Dan Shelhamer',
    verifiedDate: '2026-12-08',
    link: '/buy/#home-search',
    items: [],
  },
  {
    slug: 'assumable-mortgages',
    title: 'Assumable mortgages',
    summary: 'Some FHA, VA, and USDA loans can transfer, if the servicer approves.',
    body: 'An assumable loan lets a buyer take over the remaining balance and the existing rate. You still cover the difference between the price and that balance. The servicer has to approve you, and I will not guess the rate. The guide explains what still has to be verified. For an East Valley search, see how to [find assumable homes in Mesa, Gilbert and the East Valley](/assumable-mortgages/find-assumable-homes-east-valley/).',
    href: '/assumable-mortgages/',
    linkLabel: 'How assumable loans work',
    source: 'Dan Shelhamer, assumable mortgages guide on this site',
    verifiedDate: '2026-12-08',
    link: '/assumable-mortgages/',
    items: [],
  },
  {
    slug: 'off-market',
    title: 'Off-market opportunities',
    summary: 'A conversation about a sale before a home is publicly advertised, where available.',
    body: 'Some owners will consider a sale before a home is on the public market. I look for that where available, and only when the owner has agreed to the conversation. If something fits the brief you gave me, I will bring it to you.',
    href: '#home-search',
    linkLabel: 'Share what you want',
    source: 'Dan Shelhamer',
    verifiedDate: '2026-12-08',
    link: '/buy/#home-search',
    items: [],
  },
];
