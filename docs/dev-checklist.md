# Private development checklist

This file is for Dan and whoever edits the site. It is not linked from any public page, and it is not part of the built website.

Do not invent reviews, statistics, credentials, listings, biography facts, rates, or builder incentives. If an item below is still blank, the public site hides it.

## Published contact details

- Phone: `(480) 973-5855`, links use `tel:+14809735855`
- Email: `Dan@swifthometeam.com`
- Employing broker shown in the footer: Done Deal Realty
- No team name is shown. The email domain is the address only.

## Still needed from Dan

### Identity and compliance

- More photographs of Dan, if he wants them besides the approved portrait in `src/assets/photos/dan-shelhamer.png`. That portrait is on the homepage introduction, About, and Contact, and it is the default share image.
- Longer biography in his own words (`longBio`). The public About page currently uses only the introduction from the website brief. It does not state years licensed, sales counts, or awards.
- Arizona real estate license number (`licenseNumber`). It is omitted until then. Do not print “to be added.”
- Done Deal Realty office street, city, and ZIP (`brokerageStreet`, `brokerageCity`, `brokeragePostalCode`). Omitted until then.
- Brokerage-approved principal-buyer disclosure (`principalBuyerDisclosure`). The cash-offer page states in plain language that a direct purchase is as principal buyer, not as the seller’s agent. Replace that sentence with the brokerage’s required wording before treating the page as the legal notice.
- Brokerage review of the privacy policy and terms.
- Consultation scheduling URL (`bookingUrl`). Until then, schedule buttons go to the contact page.
- Social profile URLs (`social`). Empty links stay hidden.
- Further testimonials, if he wants any from his current brokerage. The seven Google reviews now on the site are from his time with the Klaus Team in Mesa. They are quoted exactly, labeled as such, and linked to that Google listing. Stars show only on the four reviews whose ratings were confirmed. Do not add an average score or a review count.
- Verified transaction stories, only with permission and the right context.
- Accomplishments he wants published. None are stated now.

### Photography and listings

- Real listing photography, or IDX, before any “featured properties” block returns. That block is removed. Do not label stock photos as his listings.
- Local photography for each city before a community page is treated as a guide.

### Community guides

City pages list the cities he works and invite a conversation. They do not describe neighborhoods, prices, schools, or statistics. `placeholder: true` keeps each city page out of the sitemap and on `noindex`.

Set `placeholder: false` only after the page is original, checked, and something he will stand behind. Then add local photography, housing styles, neighborhoods he actually works, dated market figures with sources, and buyer or seller questions he is willing to answer.

### Market insights

Two unfinished drafts live in `docs/drafts/`. They are not published. Move a finished article into `src/content/blog/`, set `draft: false`, and give it a real title, date, and summary. Cite sources and dates for any market figure.

### Forms and follow-up

Netlify Forms in the build:

- `contact`
- `buyer-criteria` (Start Your Home Search, also on the buy page)
- `home-valuation`
- `cash-offer`
- `investment-inquiry`
- `newsletter` (email consent only; no phone or text consent)
- `assumable-alert` (assumable home alert, on `/assumable-mortgages/`)

Each has a honeypot (`bot-field`), a required consent checkbox, and posts to `/thank-you/`.

After deploy, confirm the form names under Netlify Forms and turn on notification email to `Dan@swifthometeam.com`. A CRM connection is not turned on. The assumable alert is not tagged in Follow Up Boss. That connection is still not built.

Not built yet, because the page does not yet have a dedicated inquiry of its own:

- New-construction incentive request

That can use the contact form until the page is expanded.

### Analytics

Google Analytics 4 is wired in `src/lib/analytics.ts`. The tag is included only when `CONTEXT` is `production`. The privacy policy names Google Analytics.

## Later phases (not in this pass)

### Homepage and navigation

- Dan still chooses the hero. The live page keeps the current split (type, then photograph). An editorial alternative was shown only as screenshots.
- Move the personal introduction higher, once he approves a new section order.
- Credibility strip.
- Collapse the nine “why work with me” points into five: local expertise, an investor’s perspective, strategic negotiation, multiple ways to buy and sell, and decisions from the numbers.
- Navigation with Buy and Sell dropdowns. About stays easy to find. Let’s Talk stays visible.
- Optional mobile bar with Call and Contact, now that the phone number is real.

### Signature pages

- Assumable mortgages: fuller explanation (eligible loan types, payment, equity gap, qualification, lender approval, process), a dedicated form, and the headline “The Home You Want. Potentially a Lower Interest Rate.” No invented rates or client stories.
- New construction: a page that can be updated with dated, verified incentives, and the headline “Discover Opportunities Beyond the Advertised Price.” No invented homes, rates, or promotions.
- Seller page: results-oriented sections for pricing, marketing, preparation, photography, negotiation, and transaction management, with valuation as the main action.
- Cash offer: a clearer side-by-side of listing versus direct sale, plus the brokerage disclosure above.
- Investor page: criteria for strategy, price, rehab, funding, target return, and timeline, without promising deals or returns. Button label to consider: “Join My Investor Network.”

### Search, content, and measurement

- IDX property search. Until then, “Start Your Home Search” is the request form. Do not link a button to a nonfunctional search.
- CRM integration and a test that a lead email actually arrives.
- Google Search Console. Google Analytics 4 is already installed for production.
- Full community guides and a real market-insights library.
- Traffic and conversion review after the site has data.
