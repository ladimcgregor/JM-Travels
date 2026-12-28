# JM Travels: Website

A premium, mobile-first, SEO-ready website for JM Travels, built with [Astro](https://astro.build) + React
islands + Tailwind CSS v4, following the JM Travels design system and website brief, with Jemima (the Lead
Traveller) as the named voice of the brand.

## Stack, and why

- **Astro**: ships almost no JavaScript by default, which is what a photography-heavy, SEO-critical, content-heavy
  site like this needs. Pages are static HTML at build time; only the enquiry forms hydrate as small React islands.
- **Content Collections** (`src/content/`): trips, destinations, testimonials and journal articles are plain
  Markdown files with a type-checked schema (`src/content.config.ts`). This is the site's CMS: no database, no
  external service, no login, just files a non-technical person can edit (see "Editing content" below).
- **Tailwind CSS v4**: design tokens (colours, type scale, spacing, radii) are defined once in
  `src/styles/global.css` per the design system, so every page draws from the same system.
- **Web3Forms**: powers every form (Bespoke Trip, Contact, Consultation, Visa Assistance, Referral) without needing
  a backend server. Free, includes spam protection, and is combined here with a honeypot field and client-side
  validation (zod). A successful submission redirects to `/thank-you`.

## Type and colour system

- **Display font:** Bricolage Grotesque (variable weight): a display grotesque with real character, chosen
  deliberately over a generic editorial serif so the brand reads current and a little alive.
- **Body font:** Onest (variable weight): clean, functional, highly legible at small sizes.
- **Palette:** navy (`#102A43`) for authority, warm white/sand for a premium canvas, muted gold as an accent only,
  never a dominant fill. Full token list in `src/styles/global.css` and `DESIGN.md`.
- **Buttons:** a deliberate "hard shadow" pop style (solid border plus an offset, unblurred shadow that lifts on
  hover and collapses on press) rather than a flat fill that just fades on hover. This is the site's one moment of
  playfulness. See `.btn` in `src/styles/global.css`.
- **Cursor-reactive surfaces:** every card, circular photo and standalone image grows subtly on hover
  (`.hover-grow` / `.card-surface:hover`), with an exponential ease-out and no bounce.

`PRODUCT.md` and `DESIGN.md` at the project root capture the full strategic and visual system (written for the
[impeccable](https://github.com) design skill, but readable as plain project docs regardless of tooling).

## Getting started

```bash
npm install
cp .env.example .env   # then fill in real values, see below
npm run dev
```

Visit `http://localhost:4321`.

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
npx astro check   # type-check the project
```

## Before this goes live: replace these placeholders

Everything below lives in **one file**, [`src/config/site.ts`](src/config/site.ts), so there's one place to update:

- Jemima's real photo at `public/images/founder/founder-portrait.jpg` (a clean "photo coming soon" placeholder
  shows until this file exists)
- WhatsApp number and display phone number
- Real email address
- Instagram / TikTok links and handles
- Business location, and the `latitude`/`longitude` pair used for the Contact page map and local business schema
  (currently centred on Lagos generally, not a specific office address)
- `responseTimePromise`: shown near every form and on the thank-you page; keep it realistic

Also:

- **Forms**: the [Web3Forms](https://web3forms.com) access key is set in `src/config/site.ts` (`integrations`);
  enquiries go to the email address that key was created with. To change the receiving inbox, create a new key
  with that email and replace it there. If a submission ever fails, the form offers the visitor a pre-filled
  WhatsApp message instead, so no enquiry is lost.
- **`.env`** (optional): create it from `.env.example` to add a Google Analytics 4 Measurement ID.
- **`astro.config.mjs`**: update `SITE_URL` to the real production domain (used for the sitemap and canonical URLs).
- **Photography**: `public/images/photos/` holds real travel photography (a mix of licensed Unsplash photos and
  generated destination images gathered while building this). One destination, New York, still uses a Lorem Picsum
  placeholder because no real photo was available; search the codebase for `picsum.photos` to find it. Swap in
  JM Travels' own trip photography over time, the brief is explicit that this matters.
- **Testimonials**: `src/content/testimonials/` is intentionally empty (the brief is explicit: never fabricate
  testimonials). See `src/content/testimonials/README.txt` for the exact format to add real ones as they come in.
- **Legal pages**: Privacy Policy, Terms & Conditions and Cookie Policy are solid starting drafts, not a substitute
  for legal review in the jurisdiction(s) JM Travels operates in.
- **Trip pricing**: the three sample trips (Zanzibar, Dubai, Cape Town) don't show pricing (`startingPrice` is
  unset). Add it per trip once real pricing is confirmed, or leave it out to keep an enquiry-first flow.

## Editing content (no developer needed for routine updates)

Everything in `src/content/` is a folder of Markdown files with a "frontmatter" block (the `---`-delimited section
at the top) for structured fields, and a body below for freeform text/HTML.

| To add/edit | Edit files in | Notes |
|---|---|---|
| An organised trip | `src/content/trips/` | Copy an existing file, change the frontmatter and body. (`featured` is kept in the schema but isn't currently displayed anywhere, since the homepage no longer lists trips.) |
| A destination | `src/content/destinations/` | `region` must be one of the six categories used on the Destinations page. |
| A testimonial | `src/content/testimonials/` | Only add real ones with the customer's permission, see the README.txt there. |
| A journal article | `src/content/journal/` | `category` must match one of the categories already in use (or add a new one to the schema in `src/content.config.ts`). |

After editing, run `npm run build` (or just `npm run dev` while working); new files are picked up automatically,
no code changes required. Astro will flag a build error if a required field is missing or misspelled, which is
intentional: it catches content mistakes before they reach the live site.

## What's already implemented against the brief

- Full sitemap: Home, About, Services (+ per-service pages), Organised Trips (+ per-trip pages), Bespoke Travel,
  Travel Consultations, Visa Assistance (with the required non-guarantee disclaimer), Destinations (+ per-destination
  pages), Travel Journal (+ articles), Testimonials, Contact (+ map and directions), Refer a Friend, FAQs, a
  thank-you page, a custom 404, and legal pages.
- A deliberately short homepage (hero, services, why JM Travels, final CTA) built to prompt an enquiry rather than
  answer every question up front. Trips, destinations, testimonials, the journal and the full process live on their
  own pages; pages outside the main nav are linked from the footer's "More" column. Keep it that way: resist adding
  sections back to the homepage.
- A short trip enquiry form: name, WhatsApp, optional email, destination, departure date, trip length, number of
  travellers and optional notes.
  Budget, accommodation, interests and visa needs are covered in the follow-up conversation.
- WhatsApp as a first-class conversion channel: a floating button on desktop, a full-width sticky bar on mobile,
  page-specific pre-filled messages, and a WhatsApp CTA alongside every form. A response-time promise appears near
  every form and on the thank-you page.
- Breadcrumbs (with `BreadcrumbList` schema) on every trip, destination, journal and service detail page.
- Mobile-first responsive layout, keyboard-accessible navigation and forms, visible focus states, and
  `prefers-reduced-motion` support.
- SEO: unique page titles and meta descriptions everywhere, Open Graph/Twitter tags with a real default social
  share image (`public/images/og-default.jpg`), canonical URLs, JSON-LD structured data (TravelAgency with
  address/geo, Article, TouristTrip, TouristDestination, FAQPage, BreadcrumbList), an auto-generated sitemap, and
  `robots.txt`.
- Security: form input validation plus a spam honeypot, security headers in `public/_headers` (Netlify/Cloudflare
  Pages, see `vercel.json.example` if deploying to Vercel instead), no collection of sensitive documents, and
  secrets kept out of the repo via `.env`.
- Analytics-ready: adding a GA4 Measurement ID to `.env` turns on tracking sitewide with no code changes.
- Deliberately honest content: Jemima's story distinguishes her personal travel experience from JM Travels' own
  (not-yet-existing) trip history, and the Testimonials sections show an honest "building our track record" state
  instead of anything fabricated, per the brief's explicit instruction. Case studies and customer reviews are
  intentionally not included yet for the same reason; add them once real trips have been completed.

## Deploying

This builds to static files (`npm run build` -> `dist/`), so it deploys anywhere: Cloudflare Pages, Netlify, Vercel,
or any static host. `public/_headers` is picked up automatically by Netlify and Cloudflare Pages for security
headers; for Vercel, rename `vercel.json.example` to `vercel.json`.

To turn on analytics, set `PUBLIC_GA_MEASUREMENT_ID` in your hosting provider's dashboard: `.env` is git-ignored
and never gets deployed. The forms need no hosting setup.
