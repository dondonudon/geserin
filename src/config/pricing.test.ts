import { describe, expect, it } from 'vitest';
import {
  calculateEstimate,
  PACKING_FEE_DEFAULT,
  PACKING_FEE_SMALL,
  PROPERTY_ORDER,
  PROPERTY_PRICING,
  ROUTE_ORDER,
  type PropertyType,
  type RouteType,
} from '@/config/pricing';

/**
 * The public price list, as agreed with the business.
 *
 * This duplicates `PROPERTY_PRICING` on purpose. The matrix is a contract — a
 * number that moves here without someone also moving it below is exactly the
 * accident this file exists to catch. Changing a price means changing both, in
 * the same commit, deliberately.
 *
 * `null` = quoted on request; the site must show no figure for that cell.
 */
const PUBLISHED: Record<PropertyType, Record<RouteType, readonly [number, number] | null>> = {
  kos: {
    dalam_kota: [650_000, 1_000_000],
    jateng_diy: [1_500_000, 1_950_000],
    antar_provinsi: null,
  },
  rumah1: {
    dalam_kota: [1_300_000, 1_600_000],
    jateng_diy: [2_600_000, 3_500_000],
    antar_provinsi: null,
  },
  rumah2: {
    dalam_kota: [1_950_000, 2_500_000],
    jateng_diy: [4_000_000, 5_800_000],
    antar_provinsi: null,
  },
  kantor: {
    dalam_kota: null,
    jateng_diy: null,
    antar_provinsi: null,
  },
};

const ADDON_FURNITURE = { min: 400_000, max: 700_000 };
const PACKING_MAX_EXTRA = 200_000;

function quoteOnlyCells(): Array<[PropertyType, RouteType]> {
  return PROPERTY_ORDER.flatMap((property) =>
    ROUTE_ORDER.filter((route) => PUBLISHED[property][route] === null).map(
      (route) => [property, route] as [PropertyType, RouteType],
    ),
  );
}

describe('PROPERTY_PRICING', () => {
  it('matches the published price list, cell by cell', () => {
    for (const property of PROPERTY_ORDER) {
      for (const route of ROUTE_ORDER) {
        expect(PROPERTY_PRICING[property].baseRanges[route], `${property}/${route}`).toEqual(
          PUBLISHED[property][route],
        );
      }
    }
  });

  it('never publishes a ceiling below its floor', () => {
    for (const property of PROPERTY_ORDER) {
      for (const route of ROUTE_ORDER) {
        const band = PROPERTY_PRICING[property].baseRanges[route];
        if (!band) continue;
        expect(band[0], `${property}/${route}`).toBeLessThanOrEqual(band[1]);
      }
    }
  });

  it('prices a room move below a family home wherever both are priced', () => {
    for (const route of ROUTE_ORDER) {
      const kos = PROPERTY_PRICING.kos.baseRanges[route];
      const rumah2 = PROPERTY_PRICING.rumah2.baseRanges[route];
      if (!kos || !rumah2) continue;
      expect(kos[0], route).toBeLessThan(rumah2[0]);
      expect(kos[1], route).toBeLessThan(rumah2[1]);
    }
  });
});

describe('calculateEstimate', () => {
  it('returns the bare band when no add-on is selected', () => {
    expect(
      calculateEstimate({
        property: 'rumah1',
        route: 'dalam_kota',
        addonPacking: false,
        addonFurniture: false,
      }),
    ).toEqual({
      kind: 'range',
      property: PROPERTY_PRICING.rumah1,
      min: 1_300_000,
      max: 1_600_000,
      addons: [],
    });
  });

  it('adds the tier packing fee to both ends and the overage to the ceiling only', () => {
    const full = calculateEstimate({
      property: 'rumah1',
      route: 'dalam_kota',
      addonPacking: true,
      addonFurniture: false,
    });

    expect(full.kind).toBe('range');
    if (full.kind !== 'range') return;

    expect(full.min).toBe(1_300_000 + PACKING_FEE_DEFAULT);
    expect(full.max).toBe(1_600_000 + PACKING_FEE_DEFAULT + PACKING_MAX_EXTRA);
    expect(full.addons).toEqual(['packing']);
  });

  it('charges the cheaper packing fee for kos', () => {
    const packed = calculateEstimate({
      property: 'kos',
      route: 'dalam_kota',
      addonPacking: true,
      addonFurniture: false,
    });

    expect(packed.kind).toBe('range');
    if (packed.kind !== 'range') return;

    expect(PACKING_FEE_SMALL).toBeLessThan(PACKING_FEE_DEFAULT);
    expect(packed.min).toBe(650_000 + PACKING_FEE_SMALL);
    expect(packed.max).toBe(1_000_000 + PACKING_FEE_SMALL + PACKING_MAX_EXTRA);
  });

  it('adds the furniture uplift as a fixed min/max pair', () => {
    const both = calculateEstimate({
      property: 'rumah2',
      route: 'dalam_kota',
      addonPacking: true,
      addonFurniture: true,
    });

    expect(both.kind).toBe('range');
    if (both.kind !== 'range') return;

    expect(both.min).toBe(
      1_950_000 + PACKING_FEE_DEFAULT + ADDON_FURNITURE.min,
    );
    expect(both.max).toBe(
      2_500_000 + PACKING_FEE_DEFAULT + PACKING_MAX_EXTRA + ADDON_FURNITURE.max,
    );
    expect(both.addons).toEqual(['packing', 'furniture']);
  });

  it('never tightens the band when an add-on is selected', () => {
    for (const property of PROPERTY_ORDER) {
      for (const route of ROUTE_ORDER) {
        const bare = calculateEstimate({
          property,
          route,
          addonPacking: false,
          addonFurniture: false,
        });
        const loaded = calculateEstimate({
          property,
          route,
          addonPacking: true,
          addonFurniture: true,
        });
        if (bare.kind !== 'range' || loaded.kind !== 'range') continue;

        const label = `${property}/${route}`;
        expect(loaded.min, label).toBeGreaterThan(bare.min);
        expect(loaded.max, label).toBeGreaterThan(bare.max);
        expect(loaded.max - loaded.min, label).toBeGreaterThanOrEqual(bare.max - bare.min);
      }
    }
  });

  it('asks for a quote instead of guessing on every unpublished cell', () => {
    const cells = quoteOnlyCells();
    expect(cells.length).toBeGreaterThan(0);

    for (const [property, route] of cells) {
      for (const addonPacking of [false, true]) {
        for (const addonFurniture of [false, true]) {
          const estimate = calculateEstimate({
            property,
            route,
            addonPacking,
            addonFurniture,
          });

          expect(estimate.kind, `${property}/${route}`).toBe('quote');
          // A quote must not smuggle a number through for a caller to render.
          expect(estimate).not.toHaveProperty('min');
          expect(estimate).not.toHaveProperty('max');
        }
      }
    }
  });

  it('keeps the chosen add-ons on a quote so the lead still records what was asked for', () => {
    const estimate = calculateEstimate({
      property: 'kantor',
      route: 'dalam_kota',
      addonPacking: true,
      addonFurniture: true,
    });

    expect(estimate.kind).toBe('quote');
    expect(estimate.addons).toEqual(['packing', 'furniture']);
  });
});
