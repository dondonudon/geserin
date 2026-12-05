/**
 * Local area page registry.
 *
 * These are the five named places around Semarang that customers search for by
 * name. They are deliberately NOT a city × service matrix: one page per place,
 * each answering the local move, with the service pages linked from it. A page
 * for every area × property combination would be hundreds of near-duplicates,
 * and Google treats that as doorway pages, not coverage.
 *
 * The price band follows the same zone the estimator uses. Ungaran, Kendal and
 * Demak sit inside the Semarang metro zone; Salatiga and Magelang use the
 * Central Java–DIY zone. The page renders the same numbers the estimator would.
 */

import { PROPERTY_PRICING, type RouteType } from '@/config/pricing';

export type AreaId = 'ungaran' | 'salatiga' | 'magelang' | 'kendal' | 'demak';

/** Proper nouns: identical in both languages, so they live outside the dictionaries. */
export const AREA_CITY: Record<AreaId, string> = {
  ungaran: 'Ungaran',
  salatiga: 'Salatiga',
  magelang: 'Magelang',
  kendal: 'Kendal',
  demak: 'Demak',
};

/** URL path per area, without a trailing slash. */
export const AREA_SLUG: Record<AreaId, string> = {
  ungaran: 'jasa-pindah-ungaran',
  salatiga: 'jasa-pindah-salatiga',
  magelang: 'jasa-pindah-magelang',
  kendal: 'jasa-pindah-kendal',
  demak: 'jasa-pindah-demak',
};

export const AREA_ORDER: readonly AreaId[] = [
  'ungaran',
  'salatiga',
  'magelang',
  'kendal',
  'demak',
];

/** Canonical path for an area page, e.g. `/jasa-pindah-ungaran`. */
export function areaPath(id: AreaId): string {
  return `/${AREA_SLUG[id]}`;
}

const AREA_ZONE: Record<AreaId, RouteType> = {
  ungaran: 'dalam_kota',
  kendal: 'dalam_kota',
  demak: 'dalam_kota',
  salatiga: 'jateng_diy',
  magelang: 'jateng_diy',
};

export interface AreaEstimate {
  min: number;
  max: number;
}

/**
 * The area's band, read from the same matrix the estimator uses. Returns `null`
 * only if a future pricing change removes one end of the range; the page then
 * asks for a quote instead of showing a half-band.
 */
export function areaEstimate(id: AreaId): AreaEstimate | null {
  const zone = AREA_ZONE[id];
  const floor = PROPERTY_PRICING.rumah1.baseRanges[zone];
  const ceiling = PROPERTY_PRICING.rumah2.baseRanges[zone];

  return floor && ceiling ? { min: floor[0], max: ceiling[1] } : null;
}
