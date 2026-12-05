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
 * to routes and price bounds, which are language-neutral.
 */

import { PROPERTY_PRICING, type PropertyType, type RouteType } from '@/config/pricing';
import type { ServiceId } from '@/i18n/types';

/** URL path per service, without a trailing slash (Next.js normalises it). */
export const SERVICE_SLUG: Record<ServiceId, string> = {
  rumah: 'jasa-pindah-rumah-semarang',
  kantor: 'jasa-pindah-kantor-semarang',
  kos: 'jasa-pindah-kos-semarang',
  apartemen: 'jasa-pindah-apartemen-semarang',
  murah: 'jasa-pindah-murah-semarang',
  packing: 'jasa-packing-semarang',
  'antar-kota': 'jasa-pindah-antar-kota',
};

/** Canonical path for a service page, e.g. `/jasa-pindah-rumah-semarang`. */
export function servicePath(id: ServiceId): string {
  return `/${SERVICE_SLUG[id]}`;
}

export interface ServiceEstimate {
  min: number;
  max: number;
}

/** A single cell of the pricing matrix: which tier, which route zone. */
type PriceBound = readonly [PropertyType, RouteType];

/**
 * Which pricing cell each page quotes.
 *
 * The hero shows the cheapest opening price and the dearest ceiling for that
 * page's scope, read straight out of `pricing.ts`. This exists so the range on
 * a landing page and the range the estimator produces are the *same* numbers —
 * a price change is made once, in `pricing.ts`, and every page follows.
 */
const ESTIMATE_BOUNDS: Partial<Record<ServiceId, { min: PriceBound; max: PriceBound }>> = {
  // 1–2 bedroom house floor → 3+ bedroom ceiling, in-city.
  rumah: { min: ['rumah1', 'dalam_kota'], max: ['rumah2', 'dalam_kota'] },
  kantor: { min: ['kantor', 'dalam_kota'], max: ['kantor', 'dalam_kota'] },
  kos: { min: ['kos', 'dalam_kota'], max: ['kos', 'dalam_kota'] },
  apartemen: { min: ['rumah1', 'dalam_kota'], max: ['rumah2', 'dalam_kota'] },
  // Transport-only room move floor → small-house fully-handled ceiling.
  murah: { min: ['kos', 'dalam_kota'], max: ['rumah1', 'dalam_kota'] },
  // Cheapest inter-city room move → dearest office move out of province.
  'antar-kota': { min: ['kos', 'jateng_diy'], max: ['kantor', 'antar_provinsi'] },
  // packing is an add-on priced by volume and material, not a property move;
  // the hero asks for a quote instead of showing the wrong band.
};

/**
 * The page's band, or `null` when either end of it is quoted on request.
 *
 * A half-band ("from X, ceiling on request") is not a thing the hero can
 * render, so both ends must be published for a number to appear at all.
 */
export function serviceEstimate(id: ServiceId): ServiceEstimate | null {
  const bounds = ESTIMATE_BOUNDS[id];
  if (!bounds) return null;

  const [minProperty, minRoute] = bounds.min;
  const [maxProperty, maxRoute] = bounds.max;

  const floor = PROPERTY_PRICING[minProperty].baseRanges[minRoute];
  const ceiling = PROPERTY_PRICING[maxProperty].baseRanges[maxRoute];

  return floor && ceiling ? { min: floor[0], max: ceiling[1] } : null;
}
