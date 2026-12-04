# Dan Shelhamer Homes

Personal site for Dan Shelhamer, Realtor and cash home buyer with Swift Home Team at Done Deal Realty. It is a static [Astro](https://astro.build) site meant to be deployed on Netlify at [danshelhamerhomes.com](https://danshelhamerhomes.com), with DNS on Cloudflare.

Version 1 has no live MLS or IDX search. Buyers tell Dan what they need, and he follows up.

## Before you launch

Almost everything only Dan knows lives in one file: [`src/data/site.ts`](src/data/site.ts). Search that file for `TODO` and replace each one.

| Still to add | Where |
| --- | --- |
| Phone | `phone` in `src/data/site.ts` |
| Email | `email` in `src/data/site.ts` |
| Arizona real estate license number | `licenseNumber` in `src/data/site.ts` |
| Done Deal Realty street, city, and ZIP | `brokerageStreet`, `brokerageCity`, `brokeragePostalCode` in `src/data/site.ts` |
| Headshot | Replace `public/images/headshot-placeholder.svg` and set `headshot` to the new path, for example `/images/dan-shelhamer.jpg`. The “Headshot coming soon” label stays while the path contains the word `placeholder`. |
| Short introduction | `shortBio`, then set `shortBioIsStarter` to `false` |
| Full biography | `longBio` (blank lines become paragraphs) |
| Reviews | Replace each item in `reviews`. Leave `placeholder: true` until the words and the name are real. The site badges those cards **Placeholder** and shows the quote “Your review here”. |
| Social profile URLs | `social` hrefs. An empty href stays hidden. |
| Community guides | `src/content/communities/*.md`. Set `placeholder: false` only after the page is yours. |
| Blog drafts | `src/content/blog/`. See below. |
| Privacy policy and terms | `src/pages/privacy.astro` and `src/pages/terms.astro`. Both are templates marked for brokerage review. They are not legal advice. |

Blank phone, email, license, and address fields render as “to be added”. The footer lists whatever is still missing. Schema.org markup uses the literal placeholder `TODO` for any of those fields that are still empty. Do not invent a license number, a review, or a sales statistic to fill a gap.

The house photos are Unsplash stand-ins. They are not listings and not photos of a specific city. See [Image credits](#image-credits).

## Run locally

Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. `npm run check` runs Astro’s type checker.

## Add a blog post

Create a Markdown file in `src/content/blog/`, for example `src/content/blog/offer-tips.md`:

```markdown
---
title: What to decide before you write an offer
description: A short note for buyers in the Phoenix metro.
pubDate: 2026-12-04
draft: true
author: Dan Shelhamer
---

The first paragraph visitors will read.
```

- `draft: true` shows a draft banner, adds `noindex`, and leaves the post out of the sitemap. Set it to `false` when the post is ready, and take the word “Draft” out of the title if you used it.
- The two files that start with `draft-` are starter outlines. Rewrite them in your own voice before you treat them as published.
- The site rebuilds the blog index and the post page from that file. No other registration step.

## Edit a community guide

Each city Dan serves has a file in `src/content/communities/`. The filename is the URL slug (`mesa.md` becomes `/communities/mesa/`).

Keep the city list in `src/data/site.ts` in sync with those filenames. The build fails if a city is missing a file or a file does not match the list. To add a city later, add it in both places.

While `placeholder: true`, the page tells visitors the guide is not written yet. Replace the body with notes you are willing to stand behind, then set `placeholder: false`. Do not add school ratings, prices, or neighborhood claims you have not checked.

## Forms

Four static HTML forms are marked for [Netlify Forms](https://docs.netlify.com/manage/forms/setup/):

| Form | Page | Netlify form name |
| --- | --- | --- |
| What’s my home worth? | `/sell/` | `home-worth` |
| Buyer needs | `/buy/` | `buyer-needs` |
| Deals list | `/invest/` | `deals-list` |
| Contact | `/contact/` | `contact` |

Each form has `data-netlify="true"`, a honeypot field named `bot-field`, and a required consent checkbox for contact by phone call, text, and email. Submissions post to `/thank-you/`.

After the first production deploy, open **Forms** in the Netlify site and confirm those four names. Turn on email notifications to Dan’s address. The honeypot is already in the HTML. Netlify’s spam filter can be enabled in the dashboard as well.

The home-value form asks Dan for a personal CMA. It does not calculate an automated estimate.

## Connect Netlify

The repo includes [`netlify.toml`](netlify.toml), so a new site only needs to be connected:

1. In Netlify, choose **Add new site** → **Import an existing project**, and pick this GitHub repository.
2. Netlify should read the build settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `22`
3. Deploy. You do not need a Netlify adapter. The site is plain static HTML.
4. Confirm the four forms appear under **Forms**, and set the notification email.
5. Under **Domain management**, add `danshelhamerhomes.com` and `www.danshelhamerhomes.com`.
6. Set the primary domain to `danshelhamerhomes.com`. The `netlify.toml` redirect sends `www` to the apex once both names point here.
7. Leave Netlify’s HTTPS certificate to provision after DNS is in place (next section). Pretty URLs can stay on.

## Point Cloudflare DNS at Netlify

Keep the domain’s nameservers on Cloudflare. Do not also turn on Netlify DNS.

1. In Netlify’s domain panel, copy the site’s `*.netlify.app` hostname (it looks like `something.netlify.app`).
2. In Cloudflare, open **DNS** → **Records** for `danshelhamerhomes.com`.
3. Remove any old `A`, `AAAA`, or `CNAME` records on `@` and `www` that point somewhere else.
4. Add these records and set both to **DNS only** (grey cloud), not proxied:

| Type | Name | Target |
| --- | --- | --- |
| CNAME | `www` | the `*.netlify.app` hostname from Netlify |
| CNAME | `@` | `apex-loadbalancer.netlify.com` |

Cloudflare flattens a CNAME on the apex, so you do not need an A record. If Netlify’s **Pending DNS verification** panel shows different targets, use that panel. It is the source of truth for the site. Netlify’s external-DNS guide also lists a fallback apex `A` record of `75.2.60.5` for DNS hosts that cannot use an apex CNAME. Cloudflare can, so the CNAME above is the one to use.

5. Leave the records grey-clouded. An orange-cloud proxy answers the certificate challenge itself and can stop Netlify from issuing or renewing Let’s Encrypt.
6. Back in Netlify, wait until the domain verifies and the certificate shows as provisioned. DNS can take a while to propagate.
7. Visit `https://danshelhamerhomes.com` and `https://www.danshelhamerhomes.com`. The www host should redirect to the apex.

## Image credits

House photos are from Unsplash, used as neutral stand-ins under the [Unsplash License](https://unsplash.com/license). They are not listings and not photographs of a particular city:

- `src/assets/photos/hero.jpg` — Unsplash photo `1600596542815`
- `src/assets/photos/exterior.jpg` — Unsplash photo `1600585154340`
- `src/assets/photos/interior.jpg` — Unsplash photo `1600210492486`
- `src/assets/photos/desert-modern.jpg` — Unsplash photo `1613490493576`
- `src/assets/photos/suburban.jpg` — Unsplash photo `1564013799919`
- `src/assets/photos/cottage.jpg` — Unsplash photo `1570129477492`

The headshot and favicon are original placeholders (initials only). The equal housing mark in the footer is the standard house-and-equals symbol.
