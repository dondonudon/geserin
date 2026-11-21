/**
 * Pricing matrix for the client-side cost estimator.
 *
 * Phase 1 has no database: every number below is the single source of truth
 * used by the estimator UI *and* by the WhatsApp lead payload. Update prices
 * here only — components never hardcode amounts.
 *
 * Display names (property labels, fleet names, route hints) are NOT here: they
 * are translated copy and live in `src/i18n/{id,en}.ts` under
 * `estimator.properties` / `estimator.routes`, keyed by the ids below.
 */

export type PropertyType = 'kos' | 'rumah1' | 'rumah2' | 'kantor';
export type RouteType = 'dalam_kota' | 'jateng_diy' | 'antar_provinsi';
/** Add-ons are identified by id so the WhatsApp payload can be translated. */
export type AddonType = 'packing' | 'furniture';

export interface PropertyPricingConfig {
  id: PropertyType;
  packingAddonFee: number;
  baseRanges: Record<RouteType, [number, number]>; // [minIDR, maxIDR]
}

export const PACKING_FEE_DEFAULT = 350_000;
export const PACKING_FEE_SMALL = 200_000;

export const PROPERTY_PRICING: Record<PropertyType, PropertyPricingConfig> = {
  kos: {
    id: 'kos',
    packingAddonFee: PACKING_FEE_SMALL,
    baseRanges: {
      dalam_kota: [450_000, 650_000],
      jateng_diy: [1_200_000, 1_750_000],
      antar_provinsi: [2_400_000, 3_200_000],
    },
  },
  rumah1: {
    id: 'rumah1',
    packingAddonFee: PACKING_FEE_DEFAULT,
    baseRanges: {
      dalam_kota: [900_000, 1_300_000],
      jateng_diy: [2_300_000, 3_100_000],
      antar_provinsi: [4_200_000, 5_500_000],
    },
  },
  rumah2: {
    id: 'rumah2',
    packingAddonFee: PACKING_FEE_DEFAULT,
    baseRanges: {
      dalam_kota: [1_550_000, 2_100_000],
      jateng_diy: [3_600_000, 4_800_000],
      antar_provinsi: [6_500_000, 8_200_000],
    },
  },
  kantor: {
    id: 'kantor',
    packingAddonFee: PACKING_FEE_DEFAULT,
    baseRanges: {
      dalam_kota: [1_400_000, 2_200_000],
      jateng_diy: [3_400_000, 4_900_000],
      antar_provinsi: [6_000_000, 8_500_000],
    },
  },
};

export const PROPERTY_ORDER: readonly PropertyType[] = ['kos', 'rumah1', 'rumah2', 'kantor'];

export const ROUTE_ORDER: readonly RouteType[] = [
  'dalam_kota',
  'jateng_diy',
  'antar_provinsi',
];

export interface EstimateInput {
  property: PropertyType;
  route: RouteType;
  /** Full packing & material kemas. */
  addonPacking: boolean;
  /** Disassembly / reassembly of large furniture. */
  addonFurniture: boolean;
}

export interface Estimate {
  property: PropertyPricingConfig;
  min: number;
  max: number;
  /** Selected add-ons, in display order; translate via `dict.estimator.addons`. */
  addons: AddonType[];
}

const FURNITURE_ADDON_MIN = 200_000;
const FURNITURE_ADDON_MAX = 300_000;
const PACKING_MAX_EXTRA = 100_000;

/**
 * Pure calculation used by the estimator and the WhatsApp summary.
 *
 * Order of operations follows SYSTEM_DESIGN.md §4 exactly:
 * 1. base range for property + route
 * 2. packing add-on (per-tier fee; max also absorbs material overage)
 * 3. furniture add-on (fixed uplift)
 */
export function calculateEstimate({
  property,
  route,
  addonPacking,
  addonFurniture,
}: EstimateInput): Estimate {
  const config = PROPERTY_PRICING[property];
  const [baseMin, baseMax] = config.baseRanges[route];

  let min = baseMin;
  let max = baseMax;

  const addons: AddonType[] = [];

  if (addonPacking) {
    min += config.packingAddonFee;
    max += config.packingAddonFee + PACKING_MAX_EXTRA;
    addons.push('packing');
  }

  if (addonFurniture) {
    min += FURNITURE_ADDON_MIN;
    max += FURNITURE_ADDON_MAX;
    addons.push('furniture');
  }

  return { property: config, min, max, addons };
}
