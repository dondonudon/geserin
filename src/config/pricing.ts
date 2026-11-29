/**
 * Pricing matrix for the client-side cost estimator.
 *
 * Phase 1 has no database: every number below is the single source of truth
 * used by the estimator UI *and* by the WhatsApp lead payload. Update prices
 * here only — components never hardcode amounts.
 *
 * A cell is either a published `[min, max]` band or `null`. `null` means the
 * pair is quoted per destination: the site deliberately shows no figure and
 * points the visitor at WhatsApp instead. Every consumer has to handle it —
 * the estimator swaps the range for "penawaran sesuai tujuan", the price table
 * prints "hubungi kami", and the JSON-LD omits the `Offer` entirely.
 *
 * Display names (property labels, fleet names, route hints) are NOT here: they
 * are translated copy and live in `src/i18n/{id,en}.ts` under
 * `estimator.properties` / `estimator.routes`, keyed by the ids below.
 */

export type PropertyType = 'kos' | 'rumah1' | 'rumah2' | 'kantor';
export type RouteType = 'dalam_kota' | 'jateng_diy' | 'antar_provinsi';
/** Add-ons are identified by id so the WhatsApp payload can be translated. */
export type AddonType = 'packing' | 'furniture';

/** `[minIDR, maxIDR]` — a published band for one property/route pair. */
export type PriceBand = readonly [number, number];

export interface PropertyPricingConfig {
  id: PropertyType;
  packingAddonFee: number;
  /** `null` = quoted on request; never rendered as a number. */
  baseRanges: Record<RouteType, PriceBand | null>;
}

export const PACKING_FEE_DEFAULT = 500_000;
export const PACKING_FEE_SMALL = 300_000;

export const PROPERTY_PRICING: Record<PropertyType, PropertyPricingConfig> = {
  kos: {
    id: 'kos',
    packingAddonFee: PACKING_FEE_SMALL,
    baseRanges: {
      dalam_kota: [650_000, 1_000_000],
      jateng_diy: [1_500_000, 1_950_000],
      antar_provinsi: null,
    },
  },
  rumah1: {
    id: 'rumah1',
    packingAddonFee: PACKING_FEE_DEFAULT,
    baseRanges: {
      dalam_kota: [1_300_000, 1_600_000],
      jateng_diy: [2_600_000, 3_500_000],
      antar_provinsi: null,
    },
  },
  rumah2: {
    id: 'rumah2',
    packingAddonFee: PACKING_FEE_DEFAULT,
    baseRanges: {
      dalam_kota: [1_950_000, 2_500_000],
      jateng_diy: [4_000_000, 5_800_000],
      antar_provinsi: null,
    },
  },
  kantor: {
    id: 'kantor',
    packingAddonFee: PACKING_FEE_DEFAULT,
    baseRanges: {
      dalam_kota: null,
      jateng_diy: null,
      antar_provinsi: null,
    },
  },
};

export const PROPERTY_ORDER: readonly PropertyType[] = ['kos', 'rumah1', 'rumah2', 'kantor'];

export const ROUTE_ORDER: readonly RouteType[] = [
  'dalam_kota',
  'jateng_diy',
  'antar_provinsi',
];

/** The published band for one cell, or `null` when it is quoted on request. */
export function priceBand(property: PropertyType, route: RouteType): PriceBand | null {
  return PROPERTY_PRICING[property].baseRanges[route];
}

export interface EstimateInput {
  property: PropertyType;
  route: RouteType;
  /** Full packing & material kemas. */
  addonPacking: boolean;
  /** Disassembly / reassembly of large furniture. */
  addonFurniture: boolean;
}

/**
 * A priced range, or a request for a quote.
 *
 * Modelled as a union rather than nullable `min`/`max` so a caller cannot
 * accidentally render "Rp 0" for a pair we do not price publicly.
 */
export type Estimate =
  | {
      kind: 'range';
      property: PropertyPricingConfig;
      min: number;
      max: number;
      /** Selected add-ons, in display order; translate via `dict.estimator.addons`. */
      addons: AddonType[];
    }
  | {
      kind: 'quote';
      property: PropertyPricingConfig;
      /** Add-ons are still listed for the lead; they just have no number to add to. */
      addons: AddonType[];
    };

const FURNITURE_ADDON_MIN = 400_000;
const FURNITURE_ADDON_MAX = 700_000;
const PACKING_MAX_EXTRA = 200_000;

/**
 * Pure calculation used by the estimator and the WhatsApp summary.
 *
 * Order of operations:
 * 1. base range for property + route — or a quote request when there is none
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
  const band = config.baseRanges[route];

  const addons: AddonType[] = [];
  if (addonPacking) addons.push('packing');
  if (addonFurniture) addons.push('furniture');

  if (!band) {
    return { kind: 'quote', property: config, addons };
  }

  let [min, max] = band;

  if (addonPacking) {
    min += config.packingAddonFee;
    max += config.packingAddonFee + PACKING_MAX_EXTRA;
  }

  if (addonFurniture) {
    min += FURNITURE_ADDON_MIN;
    max += FURNITURE_ADDON_MAX;
  }

  return { kind: 'range', property: config, min, max, addons };
}
