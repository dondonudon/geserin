import { PROPERTY_PRICING, type RouteType } from '@/config/pricing';
import { formatIDR, formatIDRRange } from '@/lib/formatters';

/**
 * Price placeholders for prose.
 *
 * Content files must never type a rupiah figure: `pricing.ts` is the only place
 * a price is decided, and the estimator, the hero, the JSON-LD and any price
 * sentence in the copy all read from it. Copy that needs a number writes a
 * token instead — `Pindahan kos mulai {kos}` — and this module fills it.
 *
 * If a token survives into rendered output it is a bug, not a graceful
 * degradation, so unknown tokens are left alone and `hasUnfilledToken()` exists
 * for the content tests.
 */

type TokenName = 'kos' | 'rumah1' | 'rumah2' | 'kantor';

/** In-city band for a property type, always as `min – max`. */
function band(property: TokenName, zone: RouteType = 'dalam_kota'): string {
  const [min, max] = PROPERTY_PRICING[property].baseRanges[zone];
  return formatIDRRange(min, max);
}

/** Entry price for a property type, as a single amount. */
function from(property: TokenName, zone: RouteType = 'dalam_kota'): string {
  return formatIDR(PROPERTY_PRICING[property].baseRanges[zone][0]);
}

const TOKENS: Record<string, () => string> = {
  // In-city Semarang bands — the numbers the homepage and service pages quote.
  '{kos}': () => from('kos'),
  '{rumah1}': () => band('rumah1'),
  '{rumah2}': () => band('rumah2'),
  '{kantor}': () => band('kantor'),
  // Inter-city entry prices, used by the price FAQ.
  '{antarKota}': () => from('kos', 'jateng_diy'),
  '{antarProvinsi}': () => from('kos', 'antar_provinsi'),
};

/** `{kos}`, `{rumah1}`, `{antarProvinsi}` — digits are part of the names. */
const TOKEN_PATTERN = /\{[a-zA-Z0-9]+\}/g;

export function fillPriceTokens(text: string): string {
  return text.replace(TOKEN_PATTERN, (token) => TOKENS[token]?.() ?? token);
}
