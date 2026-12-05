/**
 * Inter-city route registry.
 *
 * One entry per `/jasa-pindah-semarang-<city>` page. These are spokes hanging
 * off the `/jasa-pindah-antar-kota` hub: the hub links to all of them, each one
 * links back and to its siblings, and the sitemap lists them.
 *
 * Why separate from `services.ts`: a route page is the same *service* sold on a
 * different corridor. The intent ("move my house to Jakarta") is narrower, the
 * competition is thinner, and the copy is about distance and timing rather than
 * about packing methods.
 */

import { PROPERTY_PRICING, type RouteType } from '@/config/pricing';
import type { CorridorId } from '@/i18n/types';

export const ROUTE_SLUG: Record<CorridorId, string> = {
  jakarta: 'jasa-pindah-semarang-jakarta',
  surabaya: 'jasa-pindah-semarang-surabaya',
  bandung: 'jasa-pindah-semarang-bandung',
  solo: 'jasa-pindah-semarang-solo',
  jogja: 'jasa-pindah-semarang-jogja',
  malang: 'jasa-pindah-semarang-malang',
  bali: 'jasa-pindah-semarang-bali',
};

/** Canonical listing order — west to east, then Bali across the strait. */
export const ROUTE_ORDER: readonly CorridorId[] = [
  'jakarta',
  'bandung',
  'solo',
  'jogja',
  'surabaya',
  'malang',
  'bali',
];

export function routePath(id: CorridorId): string {
  return `/${ROUTE_SLUG[id]}`;
}

/**
 * Which estimator zone each corridor belongs to. This is the only place the
 * mapping lives, so a price change in `pricing.ts` flows through to every
 * route hero and every `Service` schema.
 */
const ROUTE_ZONE: Record<CorridorId, RouteType> = {
  jakarta: 'antar_provinsi',
  surabaya: 'antar_provinsi',
  bandung: 'antar_provinsi',
  malang: 'antar_provinsi',
  solo: 'jateng_diy',
  jogja: 'jateng_diy',
  bali: 'antar_provinsi',
};

export interface RouteEstimate {
  min: number;
  max: number;
}

/**
 * Cheapest room move on this corridor → dearest full-house move on it.
 *
 * `null` when the corridor's zone has no published band (every `antar_provinsi`
 * corridor): the page then asks for a quote instead of showing a figure.
 */
export function routeEstimate(id: CorridorId): RouteEstimate | null {
  const zone = ROUTE_ZONE[id];

  const floor = PROPERTY_PRICING.kos.baseRanges[zone];
  const ceiling = PROPERTY_PRICING.rumah2.baseRanges[zone];

  return floor && ceiling ? { min: floor[0], max: ceiling[1] } : null;
}
