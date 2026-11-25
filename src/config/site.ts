/**
 * Central site configuration.
 *
 * Every value that differs between environments (WhatsApp number, canonical
 * origin, contact details, ad platform IDs) is read from a `NEXT_PUBLIC_*`
 * variable so marketing can change it in Vercel without a code change.
 *
 * User-facing copy does not live here — it lives in `src/i18n/*`. This file is
 * environment and contact data only, so the two languages can never drift.
 */

const DEFAULT_SITE_URL = 'https://geserin.com';
const DEFAULT_WA_NUMBER = '6281234567890';

/** Keep only digits so `wa.me` links never break on "+", spaces or dashes. */
function normalizePhone(value: string): string {
  return value.replace(/\D/g, '');
}

function readEnv(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export const site = {
  name: 'Geserin',
  url: readEnv(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL).replace(/\/+$/, ''),
  city: 'Semarang',
  region: 'Jawa Tengah',
  country: 'ID',
  /**
   * Production WhatsApp number (digits only, international format).
   * Override with NEXT_PUBLIC_WA_NUMBER.
   */
  waNumber: normalizePhone(readEnv(process.env.NEXT_PUBLIC_WA_NUMBER, DEFAULT_WA_NUMBER)),
  /** Human-readable version of the number for the footer. */
  waDisplay: readEnv(process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY, '+62 812-3456-7890'),
  email: readEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL, 'halo@geserin.com'),
  /**
   * Origin of the internal operations dashboard (geserin-ops). Leads captured on
   * this page are POSTed here before the WhatsApp hand-off — see
   * `src/lib/lead-intake.ts`. Empty string disables the hand-off entirely, which
   * is the safe default if the dashboard is not deployed yet.
   */
  dashboardUrl: readEnv(process.env.NEXT_PUBLIC_DASHBOARD_URL, '').replace(/\/+$/, ''),
  serviceAreas: ['Semarang', 'Ungaran', 'Salatiga', 'Surakarta', 'Yogyakarta', 'Jawa Tengah'],
  /**
   * Public profiles of the business.
   *
   * Every URL here is emitted verbatim in the `MovingCompany` node's `sameAs`
   * list. That is how Google ties the website, the Business Profile and the
   * social account into one entity instead of three loosely related pages —
   * which matters more for a new domain than any single page's copy.
   *
   * Rule: add a profile only when it is public, controlled by the owner, and
   * shows the same business name and city. A mismatched profile splits the
   * entity and does more harm than the missing link.
   */
  social: {
    instagram: 'https://www.instagram.com/geserin.jasapindahbarang',
  },
  /**
   * Google Business Profile.
   *
   * `profile` is the owner's share link (short, stable, always resolves) and is
   * what the footer links to. `canonical` is the resolved CID URL, used in
   * structured data so crawlers do not follow a redirect. Coordinates come from
   * the profile itself — they are the only location data confirmed by the owner,
   * so no street address is published here.
   */
  maps: {
    profile: 'https://maps.app.goo.gl/KGa1eoHZhVTCEmMNA',
    /** Place CID — the stable identifier behind the profile and the embed. */
    cid: '1286253831957360803',
    /**
     * Place ID — the identifier Google's review form takes as a query param.
     * Distinct from the CID; both address the same listing.
     */
    placeId: 'ChIJh-iAu1-NcC4Ro7DNmAux2RE',
    latitude: -7.0040098,
    longitude: 110.4823256,
    /**
     * Postal address exactly as published on the Business Profile — the GBP is
     * the record, the site copies it. `D9` is the cluster code, not "Dewi 9";
     * an NAP mismatch between site and profile is one of the few defects that
     * actively costs local-pack relevance.
     */
    address: {
      street: 'Perum Royal D9, Jl. Aryamukti Bar. V, Pedurungan Lor',
      locality: 'Semarang',
      region: 'Jawa Tengah',
      postalCode: '50192',
      country: 'ID',
    },
  },
} as const;

/**
 * Section anchors are language-neutral; only the labels are translated
 * (`dict.nav[key]`). Keeping the hrefs here means the navbar and footer can
 * never point at different anchors.
 */
export const NAV_ITEMS = [
  { key: 'why', href: '#keunggulan' },
  { key: 'packages', href: '#paket' },
  { key: 'estimator', href: '#simulasi' },
  { key: 'process', href: '#cara-kerja' },
  { key: 'coverage', href: '#area-layanan' },
  { key: 'faq', href: '#faq' },
] as const;

export type NavigationItem = (typeof NAV_ITEMS)[number];

/**
 * Ad platform identifiers. Empty string means "not configured" — the
 * corresponding script is not loaded and tracking calls become no-ops.
 */
export const analytics = {
  gtmId: readEnv(process.env.NEXT_PUBLIC_GTM_ID, ''),
  gaMeasurementId: readEnv(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, ''),
  googleAdsSendTo: readEnv(process.env.NEXT_PUBLIC_GOOGLE_ADS_SEND_TO, ''),
  metaPixelId: readEnv(process.env.NEXT_PUBLIC_META_PIXEL_ID, ''),
} as const;
