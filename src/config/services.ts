/**
 * Service page registry.
 *
 * One entry per intent page under `src/app/(id)/<slug>/`. Slugs deliberately
 * carry the exact query the page targets ("jasa pindah …") instead of the
 * brand-friendly "pindahan" form used in prose: the search phrase is
 * "jasa pindah semarang", and the URL, title, H1 and anchor text all have to
 * agree with it.
 *
 * Display copy does NOT live here — the card labels for the homepage grid are
 * translated, so they live in `dict.services`. This file only maps intent ids
 * to routes, which are language-neutral.
 */

import type { ServiceId } from '@/i18n/types';

/** URL path per service, without a trailing slash (Next.js normalises it). */
export const SERVICE_SLUG: Record<ServiceId, string> = {
  rumah: 'jasa-pindah-rumah-semarang',
  kantor: 'jasa-pindah-kantor-semarang',
  kos: 'jasa-pindah-kos-semarang',
  apartemen: 'jasa-pindah-apartemen-semarang',
  murah: 'jasa-pindah-murah-semarang',
  'antar-kota': 'jasa-pindah-antar-kota',
};

/** Canonical path for a service page, e.g. `/jasa-pindah-rumah-semarang`. */
export function servicePath(id: ServiceId): string {
  return `/${SERVICE_SLUG[id]}`;
}

/**
 * Reverse lookup used by the route files and the sitemap.
 * Returns `undefined` for anything that is not a known slug.
 */
export function serviceIdFromSlug(slug: string): ServiceId | undefined {
  const match = (Object.entries(SERVICE_SLUG) as [ServiceId, string][]).find(
    ([, value]) => value === slug,
  );
  return match?.[0];
}
