import { describe, expect, it } from 'vitest';
import { ROUTE_ORDER, routeEstimate } from '@/config/routes';
import { SERVICE_SLUG, serviceEstimate } from '@/config/services';
import type { ServiceId } from '@/i18n/types';

/**
 * A landing page shows one band: cheapest thing on the page → dearest thing on
 * the page. When either end is a quote-only cell the page must show no number,
 * so the propagation is tested here once rather than trusted in each component.
 */

describe('serviceEstimate', () => {
  it('reads the in-city floor and ceiling for a page that has both', () => {
    expect(serviceEstimate('rumah')).toEqual({ min: 1_300_000, max: 2_500_000 });
    expect(serviceEstimate('kos')).toEqual({ min: 650_000, max: 1_000_000 });
    expect(serviceEstimate('murah')).toEqual({ min: 650_000, max: 1_600_000 });
  });

  it('returns null when the page has no published band', () => {
    // kantor: every cell is quote-only; packing is priced by volume, not a move.
    expect(serviceEstimate('kantor')).toBeNull();
    expect(serviceEstimate('packing')).toBeNull();
    // antar-kota: its ceiling is an office move out of province.
    expect(serviceEstimate('antar-kota')).toBeNull();
  });

  it('never returns a half-band: both ends or nothing', () => {
    for (const id of Object.keys(SERVICE_SLUG) as ServiceId[]) {
      const estimate = serviceEstimate(id);
      if (estimate === null) continue;
      expect(estimate.min, id).toBeGreaterThan(0);
      expect(estimate.max, id).toBeGreaterThanOrEqual(estimate.min);
    }
  });
});

describe('routeEstimate', () => {
  it('prices the corridors whose zone has a published band', () => {
    expect(routeEstimate('solo')).toEqual({ min: 1_500_000, max: 5_800_000 });
    expect(routeEstimate('jogja')).toEqual({ min: 1_500_000, max: 5_800_000 });
  });

  it('asks for a quote on every antar-provinsi corridor', () => {
    for (const id of ['jakarta', 'surabaya', 'bandung', 'malang', 'bali'] as const) {
      expect(routeEstimate(id), id).toBeNull();
    }
  });

  it('covers every corridor exactly once', () => {
    const priced = ROUTE_ORDER.filter((id) => routeEstimate(id) !== null).sort();
    expect(priced).toEqual(['jogja', 'solo']);
    expect(ROUTE_ORDER).toHaveLength(7);
  });
});
