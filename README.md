# Dan Shelhamer

Personal site for Dan Shelhamer, Arizona real estate. Static [Astro](https://astro.build) site for [danshelhamerhomes.com](https://danshelhamerhomes.com), deployed on Netlify, with DNS on Cloudflare.

Brand rules, the sitemap, and the homepage copy live in [docs/brand-guide.md](docs/brand-guide.md). A rendered sample of colors, type, logos, buttons, and forms is at `/style-guide/` (not indexed).

## Before you launch

Search [`src/data/site.ts`](src/data/site.ts) for `TODO` and replace each one.

| Still to add | Field |
| --- | --- |
| Phone | `phone` |
| Email | `email` |
| Arizona real estate license number | `licenseNumber` |
| Done Deal Realty street, city, and ZIP | `brokerageStreet`, `brokerageCity`, `brokeragePostalCode` |
| Scheduling link | `bookingUrl` |
| Principal-buyer disclosure (required when Dan buys directly) | `principalBuyerDisclosure` |
| Headshot | Replace `public/images/headshot-placeholder.svg` and set `headshot`. The label stays while the path contains `placeholder`. |
| Short introduction | `shortBio`, then set `shortBioIsStarter` to `false` |
| Full biography | `longBio` |
| Reviews | `reviews`. Leave `placeholder: true` until the words are real. |
| Social profile URLs | `social` |
| Analytics provider and id | `src/lib/analytics.ts` — leave the id empty until the privacy policy names the tool |
| Community guides | `src/content/communities/*.md` |
| Market insight drafts | `src/content/blog/*.md` |
| Privacy and terms | `src/pages/privacy.astro` and `src/pages/terms.astro` |

The footer lists whatever is still missing. Do not invent a license number, a review, a sales count, or an award to fill a gap.

## Run locally

Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

```bash
npm run build
npm run check
npm run preview
```

## Add a market insight

Create `src/content/blog/my-note.md`:

```markdown
---
title: What I want buyers to decide first
description: A short note for buyers in the Phoenix metro.
pubDate: 2026-12-04
draft: true
author: Dan Shelhamer
---

First paragraph.
```

`draft: true` shows a draft banner, adds `noindex`, and leaves the post out of the sitemap. The public URL is `/market-insights/my-note/`. Old `/blog/` addresses redirect there.

## Edit a community guide

One Markdown file per city in `src/content/communities/`. The filename is the URL slug. Keep the list in `src/data/site.ts` in sync with those files. The build fails if they drift. Set `placeholder: false` only after the page is yours. Do not add prices, school ratings, or neighborhood claims you have not checked.

## Forms

Netlify Forms, each with a honeypot (`bot-field`) and a required consent checkbox for contact by call, text, and email:

| Form | Page | Name |
| --- | --- | --- |
| Home valuation | `/home-valuation/` | `home-valuation` |
| Cash offer | `/cash-offer/` | `cash-offer` |
| Buyer criteria | `/buy/` and `/property-search/` | `buyer-criteria` |
| Investment inquiry | `/invest/` | `investment-inquiry` |
| Newsletter | `/market-insights/` | `newsletter` |
| Market report signup | `/market-insights/` | `market-report` |
| Contact | `/contact/` | `contact` |

The market report form is a placeholder signup. There is no PDF yet. The style-guide sample form is not a Netlify form.

After deploy, confirm the names under **Forms** in Netlify and turn on email notifications. Visitors do not create an account to read the site.

## Not in this version

- **IDX / MLS search.** `/property-search/` explains that and collects buyer criteria.
- **CRM.** Form notifications can later be connected to Follow Up Boss. Nothing is wired up now.
- **Analytics.** `src/lib/analytics.ts` is the slot. No tracking id is included.

## Logo files

| File | Use |
| --- | --- |
| `public/brand/wordmark-obsidian.svg` | Wordmark for light backgrounds |
| `public/brand/wordmark-ivory.svg` | Wordmark for dark backgrounds |
| `public/brand/wordmark-on-ivory.svg` | Wordmark with an ivory field |
| `public/brand/wordmark-on-obsidian.svg` | Wordmark with an obsidian field |
| `public/brand/monogram-on-obsidian.svg` | DS monogram, ivory on obsidian |
| `public/brand/monogram-on-ivory.svg` | DS monogram, obsidian on ivory |
| `public/brand/social-profile.png` | Square social picture |
| `public/brand/social-profile-ivory.png` | Square social picture, light |
| `public/brand/email-signature.png` | Horizontal wordmark for email |
| `public/favicon.svg` | Browser icon |

## Connect Netlify

[`netlify.toml`](netlify.toml) sets the build command (`npm run build`), publish directory (`dist`), and Node 22.

1. Import this GitHub repository in Netlify.
2. Deploy. No adapter is required.
3. Confirm the forms and set the notification email.
4. Add `danshelhamerhomes.com` and `www.danshelhamerhomes.com`.
5. Set the primary domain to the apex. `www` redirects to it.

## Point Cloudflare DNS at Netlify

Keep the nameservers on Cloudflare. Do not also turn on Netlify DNS.

1. Copy the site’s `*.netlify.app` hostname from Netlify.
2. In Cloudflare DNS, remove old `A`, `AAAA`, or `CNAME` records on `@` and `www`.
3. Add these records and set both to **DNS only** (grey cloud):

| Type | Name | Target |
| --- | --- | --- |
| CNAME | `www` | the `*.netlify.app` hostname |
| CNAME | `@` | `apex-loadbalancer.netlify.com` |

Cloudflare flattens the apex CNAME. If Netlify’s pending-DNS panel shows different targets, use that panel. Netlify’s fallback apex `A` record is `75.2.60.5` for DNS hosts that cannot use an apex CNAME. Cloudflare can, so use the CNAME.

Leave the records grey-clouded so Netlify can issue the certificate. An orange-cloud proxy can block that. Then confirm `https://danshelhamerhomes.com` and the `www` redirect.

## Image credits

Stand-in photos from Unsplash, [Unsplash License](https://unsplash.com/license). They are not listings and not photographs of a named city.

| File | Unsplash photo id |
| --- | --- |
| `src/assets/photos/hero.jpg` | `1544984243` — desert house, lap pool, sunset, arid hills |
| `src/assets/photos/stucco.jpg` | `1523217582562` — dry-climate white stucco house |
| `src/assets/photos/attainable.jpg` | `1560185127` — everyday living room |
| `src/assets/photos/interior.jpg` | `1600210492486` |
| `src/assets/photos/living.jpg` | `1600607687939` |
| `src/assets/photos/kitchen.jpg` | `1600566753190` |

Older files still in the folder (`desert-evening.jpg`, `modern-dusk.jpg`, `everyday.jpg`, `ranch.jpg`) are not used on the site. They read as Australia, a Mediterranean villa, or a generic lawn, not the Sonoran desert.
