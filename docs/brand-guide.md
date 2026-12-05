# Dan Shelhamer — brand guide

Creative direction for danshelhamerhomes.com. The live reference is the noindex page at `/style-guide/`.

## Creative direction

**Name.** Dan Shelhamer.
**Descriptor.** Arizona Real Estate.
**Positioning.** A Realtor's expertise. An investor's perspective.
**Promise.** Helping people make smarter real estate decisions.
**Primary tagline.** A Better Perspective on Real Estate.
**Supporting line.** Local Expertise. Strategic Thinking. Real Results.

This is a personal brand. The site does not use a team name. The only brokerage language is the required advertising block in the footer: brokerage name, office address, and license number. Those three stay blank until Dan fills them in.

**Theme.** Modern Arizona sophistication. Premium without being pretentious. Masculine without being aggressive. Minimal without being sterile. Confident without being salesy. The same site has to feel right for a Paradise Valley purchase and a $350,000 first sale. Do not position Dan as luxury-only.

**Primary button.** Let's Talk Real Estate.
**Scheduling button.** Schedule a Conversation. It uses the booking URL in `src/data/site.ts` once that exists, and the contact page until then.

## Visual style

### Color

Use the colors in roughly these shares. Do not introduce bright blue, gold, neon, gradients, or heavy shadows.

| Name | Hex | Share | Use |
| --- | --- | --- | --- |
| Obsidian Charcoal | `#202321` | 35% | Headlines, navigation, buttons, footer, dark sections |
| Warm Ivory | `#F7F5F0` | 40% | Page backgrounds, text on obsidian |
| Desert Stone | `#B8AA98` | 15% | Secondary bands, dividers, borders |
| Muted Olive | `#626B58` | 7% | Eyebrows and labels on ivory |
| Subtle Bronze | `#A58460` | 3% | Thin rules and small details |

Contrast notes, so the palette stays readable:

- Obsidian on ivory is about 14.5:1. Use it for body text and headlines.
- Olive on ivory is about 5.1:1. Fine for labels. Do not put olive text on obsidian.
- Bronze on ivory is about 3.2:1. Use it for lines, not for small text.
- Desert stone on ivory is too close for text. Use it as a background or a border. Obsidian text on desert stone is about 7:1.

### Type

- Headlines: Cormorant Garamond, weight 500. Large, editorial, tight but not crushed.
- Body, navigation, and forms: Manrope, weights 400–600. Inter is the fallback.
- Body size is about 17px with a line height near 1.7.
- Eyebrows are Manrope, uppercase, tracked out, in olive on light backgrounds and desert stone on obsidian.
- Do not set type so thin it fails on a phone.

### Logo

Files live in `public/brand/`.

- **Primary wordmark.** DAN SHELHAMER in Cormorant, a short rule, then ARIZONA REAL ESTATE in small, widely spaced Manrope. Obsidian on ivory (`wordmark-obsidian.svg`, `wordmark-on-ivory.svg`) and ivory on obsidian (`wordmark-ivory.svg`, `wordmark-on-obsidian.svg`).
- **Monogram.** A separated DS, a short rule, and the name underneath. No overlapping letters, rooflines, houses, or keys. `monogram-on-obsidian.svg` and `monogram-on-ivory.svg`.
- **Favicon.** `public/favicon.svg`, the DS mark on obsidian.
- **Social profile.** `public/brand/social-profile.png` (ivory on obsidian) and `social-profile-ivory.png`.
- **Email signature.** `public/brand/email-signature.png`, the obsidian wordmark on a transparent background.

Give the wordmark clear space equal to the height of the small descriptor line. Do not recolor it outside the two approved pairs. Do not stretch it.

### Photography

Modern Arizona and desert-contemporary architecture, natural materials, mountain light, warm evenings, and ordinary Valley houses. The mix matters: a first-time seller should not feel the site is only for luxury.

Do not use handshake photos, key handoffs, or staged meetings. Do not present a stock portrait as Dan. The headshot slot stays a marked placeholder until his photo is in `src/data/site.ts`. Do not imply an example property is his listing. Featured cards say “Placeholder · not a listing.”

Credits for the current stand-in photos are in the README. They are Unsplash images, not listings and not photos of a named city.

### Voice

First person. Confident, conversational, transparent.

Do say: what will happen next, what is unknown, when a cash purchase means Dan is the buyer rather than the agent.

Do not say: “dream home awaits,” “opening doors,” “trusted real estate professional,” “key to your next chapter,” or stacks of exclamation points. Do not invent reviews, sales counts, awards, rates, or builder incentives.

### Do / don't

- Do leave generous whitespace and let photographs run wide.
- Do alternate ivory and obsidian sections.
- Do keep corners nearly square and lines thin.
- Do respect `prefers-reduced-motion`. The only motion is a short fade on `[data-reveal]`.
- Don't add pop-ups, chat bubbles, or a template hero with fake statistics.
- Don't make someone create an account to read the site.

## Sitemap

| Path | Job |
| --- | --- |
| `/` | Homepage. One story, several ways in. |
| `/about/` | Who Dan is. Biography placeholder. |
| `/buy/` | Buyer guide and buyer-criteria form. |
| `/sell/` | Listing plan. Links to valuation and cash offer. |
| `/cash-offer/` | Compare a listing with a direct sale. Principal-buyer disclosure. |
| `/invest/` | Investor conversation. No live deals. |
| `/property-search/` | Search coming soon, plus the buyer form. |
| `/home-valuation/` | Personal CMA request. |
| `/new-construction/` | How Dan approaches a builder contract. |
| `/assumable-mortgages/` | Plain-English FHA, VA, and USDA guide, plus the assumable home alert form. Payment examples are labeled hypothetical. |
| `/communities/` | City hub. |
| `/communities/[city]/` | One SEO page per city. Copy is placeholder. |
| `/market-insights/` | The blog. Draft posts stay noindex. |
| `/market-insights/[slug]/` | A single note. |
| `/reviews/` | Placeholder review slots. |
| `/contact/` | Contact form and unpublished phone, email, and office. |
| `/privacy/`, `/terms/` | Templates for brokerage review. |
| `/style-guide/` | This system, noindex. |
| `/thank-you/` | Form receipt, noindex. |

Old `/blog/` URLs redirect to `/market-insights/`.

Cities: Scottsdale, Gilbert, Chandler, Mesa, Queen Creek, Phoenix, Paradise Valley, Tempe, Apache Junction, San Tan Valley, Surprise, Goodyear.

## Homepage copy

Use this order. Do not reorder it to match a reference site.

1. Nav: wordmark, About, Buy, Sell, Cash Offer, Invest, Communities, Market Insights, and Let's Talk.
2. Full-width photograph, then the eyebrow “Real estate / Strategy / Opportunity,” the H1 “A Better Perspective on Real Estate.”, and the sentence “Whether you're buying your next home, selling your current one, or building wealth through real estate, I'll help you make your next move with confidence.” Buttons: Let's Talk Real Estate, and Explore Homes.
3. Buy with Confidence. Sell with Strategy. Invest with Insight.
4. “A Realtor. An Investor. A Strategic Partner.” Headshot placeholder, starter bio, Get to Know Me.
5. Your Goals. Your Options. Four cards: Find Your Next Home, Sell Your Home, Get a Cash Offer, Invest in Real Estate.
6. Why work with me: local knowledge, an investor’s read, negotiation, a personal plan, more than one path, listing or a direct sale, assumable mortgages, new construction, and decisions from the numbers.
7. Featured properties, labeled as examples, plus a link to property search.
8. Community grid.
9. Market intelligence cards and the latest draft notes.
10. Placeholder reviews.
11. Obsidian close: “Let's Make Your Next Move Count.” Button: Schedule a Conversation.
12. Footer with wordmark, contact placeholders, navigation, social placeholders, brokerage disclosures, privacy, terms, and Equal Housing Opportunity.

## Component system

Implemented in `src/styles/global.css` and `src/components/`.

- **Header / footer.** Sticky ivory header. Obsidian footer. Mobile menu is absolutely positioned under the header so it is not clipped.
- **Buttons.** `btn-primary`, `btn-secondary`, `btn-on-dark`, `btn-ghost-dark`. Square corners, 48px tall.
- **Eyebrow, page hero, lede.**
- **Cards.** Goal, property, insight, city, review. One-pixel borders. No drop shadows.
- **Forms.** `NetlifyForm` plus `ConsentField`. Shared field styles.
- **Final CTA.** Obsidian band.
- **Notes and draft banners.** For placeholders and unfinished posts.

See `/style-guide/` for the rendered set.

## Lead generation and conversion

Each page has one next step.

| Page | Conversion |
| --- | --- |
| Home | Let's Talk, or one of the four goal cards |
| Buy, property search | Buyer criteria form |
| Sell | Home valuation |
| Home valuation | `home-valuation` form |
| Cash offer | `cash-offer` form, after the principal-buyer explanation |
| Invest | `investment-inquiry` form |
| Market insights | `newsletter` form, and a `market-report` signup until a real PDF exists |
| Contact | `contact` form, plus Schedule a Conversation |
| Assumable mortgages | `assumable-alert` form |
| New construction, communities, about | Schedule a Conversation |

Every public form posts to Netlify with a honeypot field named `bot-field` and a required consent checkbox for contact by phone call, text, and email.

Do not add a popup. Do not gate articles behind a form.

Future, not built: Follow Up Boss (or another CRM) receiving these form notifications, and a live IDX search. Both are called out in the README. Analytics has an empty slot in `src/lib/analytics.ts`. Nothing loads until a provider and an id are set, and the privacy policy has to name them first.

## SEO architecture

- One H1 per page. Sections use H2.
- Unique title and meta description in `BaseLayout`.
- Canonical URL, Open Graph, and Twitter card tags. The default share image is the desert stand-in, described as not a listing.
- `RealEstateAgent` and `LocalBusiness` JSON-LD from `src/data/schema.ts`. Unknown phone, email, license, and address fields are the literal `TODO`, not invented data.
- City pages add a `WebPage` entity about that city. Insight posts add `BlogPosting` and are `noindex` while `draft: true`.
- XML sitemap via `@astrojs/sitemap`. Drafts, the thank-you page, and the style guide are excluded.
- `public/robots.txt` points at the sitemap.
- Internal links connect buy, sell, cash offer, invest, communities, and insights.
- Images go through Astro’s image pipeline as responsive WebP.
- Community copy stays placeholder until Dan writes it, so the pages do not rank on invented neighborhood claims.
