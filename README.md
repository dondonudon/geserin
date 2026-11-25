# Geserin — `geserin.com`

Production landing page and WhatsApp conversion engine for **Geserin**, a moving
company based in Semarang. Built as a statically rendered Next.js App Router
site, styled with the approved Navy/Emerald design system.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static prerender) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`) |
| Icons | `lucide-react` |
| Font | Plus Jakarta Sans via `next/font/google` (self-hosted at build) |
| Deploy | Vercel + Hostinger DNS |

## Commands

```bash
npm install
cp .env.example .env.local   # fill in the real IDs, then:
npm run dev                  # http://localhost:3000
npm run typecheck            # tsc --noEmit
npm run lint                 # eslint
npm run build                # production build (must pass before deploy)
```

## Environment variables

All of them live in Vercel → Project → Settings → Environment Variables.
Missing values are safe: the related script is simply not loaded and tracking
calls become no-ops.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (`https://geserin.com`) |
| `NEXT_PUBLIC_WA_NUMBER` | WhatsApp number, digits only (`62812...`) |
| `NEXT_PUBLIC_WHATSAPP_DISPLAY` | Formatted number shown in the footer |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Footer email (`halo@geserin.com`) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container (optional) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 `G-…` |
| `NEXT_PUBLIC_GOOGLE_ADS_SEND_TO` | Google Ads `AW-…/label` |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID |
| `GOOGLE_PLACES_KEY` | **Server-only.** Places API (New) key for the reviews section |

> Load **either** GTM **or** the direct GA4 tag, not both, otherwise page views
> are counted twice. Google Ads conversion calls always go through `gtag()`, so
> the Ads ID must be present even when GTM is the container.

> `GOOGLE_PLACES_KEY` must not carry the `NEXT_PUBLIC_` prefix — that would ship
> it to the browser. If it is unset, the reviews section does not render and the
> build still passes.

## Project structure

```
public/assets/            official logo SVGs (cropped to ink bounds)
public/assets/logo-mark-* mark-only exports (source for the app icon)
public/og-image.png       WhatsApp / social link preview
public/apple-touch-icon.png
src/app/(id)/             root layout + page for /        (html lang="id")
src/app/(id)/jasa-pindah-*/  six Indonesian intent pages (rumah, kantor, kos, apartemen, murah, antar-kota)
src/app/(en)/             root layout + page for /en      (html lang="en")
src/app/global-not-found.tsx  document-level 404 for both locales
src/i18n/id.ts            Indonesian copy (canonical dictionary)
src/i18n/en.ts            English copy (typed against the same contract)
src/i18n/types.ts         the Dictionary contract both files must satisfy
src/components/           one component per page section
src/components/LandingPage.tsx  page composition shared by both locales
src/components/estimator/ shared estimator state (URL intent, presets)
src/config/site.ts        env-backed contact + analytics config + nav anchors
src/config/pricing.ts     zone pricing matrix (single source of truth)
src/config/hero-intents.ts  ?layanan= intent → estimator tier mapping
src/config/services.ts    intent-page slug registry (one route per ServiceId)
src/content/services.ts   long-form Indonesian copy for the six intent pages
src/components/ServicePage.tsx  intent-page composition
src/components/service/   ServiceHero / ServiceIntro / ServiceIncludes / ServiceLinks
src/lib/tracking.ts       attribution + zero-drop WhatsApp dispatcher
src/lib/structured-data.ts  MovingCompany / WebSite / FAQPage JSON-LD
src/lib/metadata.ts       per-locale metadata + hreflang alternates
src/lib/maps.ts           Maps profile / embed URLs, all derived from the place CID
src/lib/formatters.ts     IDR + locale-aware date formatting
```

## Where to edit things

- **Prices** → `src/config/pricing.ts`. Never hardcode rupiah in components; the
  estimator and the WhatsApp summary both read this file. The estimator uses
  three pricing **zones** plus a free-text destination: the zone sets the range,
  the destination is carried into the WhatsApp lead so routes outside the three
  buckets (e.g. Balikpapan) still reach sales with a manual-quote request.
- **Fleet / crew names, labels, route hints** → `src/i18n/*`, keyed by the ids in
  `pricing.ts`. They are translated copy, so they live with the rest of the copy.
- **Any user-facing copy** → `src/i18n/id.ts` first, then mirror it in
  `src/i18n/en.ts`. TypeScript fails the build if the two dictionaries drift.
  The FAQ, hero headlines, navigation labels and metadata all come from there.
- **Intent page copy** (`/jasa-pindah-*`) → long-form bodies live in
  `src/content/services.ts`, keyed by `ServiceId`. The card labels, footer
  column and breadcrumb label come from `dict.services`, because those render on
  both locales. Routes are registered in `src/config/services.ts`.
- **Google Maps profile / address** → `site.maps` in `src/config/site.ts` (place
  CID, coordinates, postal address). The footer link, the click-to-load embed in
  the coverage section and the `MovingCompany` JSON-LD all derive from it, so the
  NAP data cannot drift from the Google listing.
- **Ads message-match** → `src/config/hero-intents.ts`. Supported:
  `?layanan=kantor`, `?layanan=kos`, `?layanan=rumah`. The parameter works on
  both locales and survives a language switch.
- **Logo** → replace `public/assets/logo-geserin-light.svg` (light surfaces) and
  `logo-geserin-dark.svg` (navy footer). Keep the artwork cropped to its ink
  bounds, otherwise the built-in whitespace makes the logo render tiny.
  The supplied exports are named by foreground colour, which is the opposite
  convention — the current mapping is:
  `Geserin_Logo_Dark.svg` → `logo-geserin-light.svg`, and vice versa.

## Conversion architecture (do not bypass)

1. `initAttribution()` persists `utm_*`, `gclid`, `fbclid` in `sessionStorage`
   on landing.
2. Every primary CTA is a `<WhatsAppButton>`, never a raw `wa.me` anchor.
3. `handleWhatsAppConversion()` fires Meta `Lead`, GA4 `generate_lead`, and the
   Google Ads `conversion` event, then redirects inside `event_callback` **or**
   after a guaranteed 300 ms timeout — mobile in-app browsers suspend JS on app
   switch, which is how leads silently disappear.
4. The message always ends with `[Ref: GADS | campaign]`, `[Ref: META | …]`, or
   `[Ref: ORGANIC]` so sales can attribute leads in the CRM.
5. Estimator interactions fire `calculator_interact` (micro-conversion), and the
   estimated minimum value is forwarded as the lead value for value-based
   bidding.

## Languages

The site is bilingual, Indonesian first.

| URL | Locale | `<html lang>` |
| --- | --- | --- |
| `/` | Indonesian (default) | `id` |
| `/en` | English | `en` |

Both routes are statically prerendered. They are separate root route groups
(`app/(id)` and `app/(en)`) purely so each can own its `<html lang>` — a nested
layout cannot change that attribute, and an English page announced as Indonesian
is misread by screen readers. The switcher is therefore a real link, not a state
toggle, and it carries `?layanan=` across so Search Ads message-match survives.

`src/i18n/types.ts` defines `Dictionary`; `id.ts` is the canonical copy and
`en.ts` is declared `satisfies Dictionary`, so a missing key is a type error.

## SEO

Eight indexable URLs: `/`, `/en`, and six Indonesian intent pages.

- Static prerender; canonical URL per page; `hreflang` alternates (`id-ID`, `en`,
  `x-default`) on the two locale homepages; `sitemap.xml` and `robots.txt`.
- Every page emits `MovingCompany` with the same `@id`, so Google merges the
  routes into one organisation entity instead of six businesses.
- Homepage: `WebSite` + `FAQPage` generated from the same dictionary the UI
  renders, so structured data cannot advertise copy the visitor does not see.
- Intent pages: `Service` (carrying the same IDR range the hero shows),
  `BreadcrumbList`, and a page-specific `FAQPage` whose questions are exactly the
  ones rendered in the accordion.
- Internal links: the homepage `#layanan` grid and the footer service column link
  all six pages with keyword-bearing anchor text; every intent page links three
  siblings, so none is a dead end.

### Intent pages are Indonesian-only (for now)

`/jasa-pindah-*` exist only under the `(id)` route group. There is no `/en`
counterpart, so those pages declare a canonical but **no** `alternates.languages`
— pointing `en` at `/en` would tell Google an unrelated homepage is their
translation. Adding English versions means adding an EN slug to
`src/config/services.ts` and mirroring the copy; until then the language switcher
sends an English reader to `/en`.

### Target keyword per page

| Route | Target query |
| --- | --- |
| `/` | jasa pindah semarang |
| `/jasa-pindah-rumah-semarang` | jasa pindah rumah semarang |
| `/jasa-pindah-kantor-semarang` | jasa pindah kantor semarang |
| `/jasa-pindah-kos-semarang` | jasa pindah kos semarang |
| `/jasa-pindah-apartemen-semarang` | jasa pindah apartemen semarang |
| `/jasa-pindah-murah-semarang` | jasa pindah murah semarang |
| `/jasa-pindah-antar-kota` | jasa pindah antar kota semarang |

The phrase is "jasa **pindah**", not "jasa pindahan": it is the form people
actually type, and it appears in the URL, title, H1 and anchor text of each
page. Prose can still say "pindahan" where it reads better.

### Review capture (`/review`)

`/review` answers with a 302 to Google's *write a review* form for the listing in
`site.maps.placeId`. It is the single short link every review ask points at —
handover cards today, WhatsApp messages later — so repointing them is one edit in
`src/lib/maps.ts`.

- `noindex` + `no-store`: it is a redirect, not a page. A cached Google target
  would outlive any future change.
- The destination needs the **place ID**, not the CID. Both identify the same
  listing; they are not interchangeable in this URL.
- Print assets live in `public/print/`: `kartu-ulasan.pdf` (A4, four 74 × 105 mm
  cards), `kartu-ulasan.html` (the source, printable from any browser), and
  `qr-ulasan.svg` / `.png` (the QR on its own, for WhatsApp or social).
- If the card copy changes, re-render `kartu-ulasan.pdf` from the HTML so the two
  do not drift.

Deliberately **not** done: no `aggregateRating` in the JSON-LD. Self-serving
review markup on your own business is against Google's structured-data policy;
the reviews are for humans to read, not for stars in the snippet.

### Reviews on the page

`ReviewsSection` renders the real Google reviews on the homepage and on every
intent page. Data comes from the Places API (New) in `src/lib/places-reviews.ts`,
fetched server-side with a **7-day revalidate**.

Two constraints shaped that design:

- **The key is server-only.** `GOOGLE_PLACES_KEY` has no `NEXT_PUBLIC_` prefix,
  so it never reaches the bundle.
- **Google caps Places storage at 30 days.** Baking reviews into a build and
  never rebuilding would quietly break that cap as soon as deploys stop. A
  weekly revalidate stays inside it and costs roughly one Place Details call a
  month.

The section returns `null` on any failure — missing key, expired key, Google
down, or a listing with no text reviews yet — so a review outage can never take
the page down. Rating-only reviews are skipped because there is nothing to show.

Review text and relative timestamps are requested in the page locale, so `/en`
does not print "5 hari lalu" under an English heading.

## Deploy

1. Import the repo into Vercel (framework preset: Next.js, no extra config).
2. Add the environment variables above.
3. Point `geserin.com` in Hostinger DNS to Vercel, then set the domain in Vercel.
4. Keep `halo@geserin.com` on Hostinger MX records — the site does not host mail.

## Known brand constraint

The design system mandates white text on `emerald-500` (`#10B981`) for conversion
buttons and `emerald-600` (`#059669`) for small uppercase eyebrow labels. Both
pairings are below WCAG AA (~2.5:1 and ~3.8:1). They are kept because they are
the approved brand treatment; every button uses bold labels, generous size, and
a visible focus ring.

An automated axe audit reports exactly one rule category — `color-contrast` —
and no structural, ARIA, label, or heading-order issues. If strict AA is ever
required, the minimal fix is:
- buttons → background `emerald-700` (`#047857`) with white text;
- eyebrows/badges → text `emerald-700` instead of `emerald-600`.

Both changes stay inside the approved emerald ramp and do not affect layout.
