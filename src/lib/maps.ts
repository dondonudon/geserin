import { site } from '@/config/site';
import type { Locale } from '@/i18n/types';

/**
 * Google Maps URL builders.
 *
 * Everything derives from the place CID so the footer link, the structured data
 * and the embed can never drift apart. The embed uses Google's keyless
 * `output=embed` form, which Google itself 301-redirects to `/maps/embed`; using
 * it keeps the source readable instead of pasting an opaque `pb=` blob.
 */

/** Canonical, redirect-free place URL — for crawlers. */
export function mapsCanonicalUrl(): string {
  return `https://www.google.com/maps?cid=${site.maps.cid}`;
}

/** Owner's short share link — for humans, it always resolves. */
export function mapsProfileUrl(): string {
  return site.maps.profile;
}

/** Embeddable map of the place, in the page language. */
export function mapsEmbedUrl(locale: Locale): string {
  return `https://www.google.com/maps?cid=${site.maps.cid}&z=16&hl=${locale}&output=embed`;
}
