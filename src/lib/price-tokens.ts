import { PROPERTY_PRICING, type RouteType } from '@/config/pricing';
import type { Locale } from '@/i18n/types';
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
 *
 * The package cards use the short tokens (`{paketKos}`, `{paketRumah2}`)
 * because an abbreviated figure is what fits that layout. They abbreviate per
 * locale — `Rp 450 rb` in Indonesian, `Rp 450k` in English — while still
 * reading the number from `pricing.ts`, so the card cannot advertise a price
 * the estimator will not produce.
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

/**
 * Abbreviated entry price for the package cards.
 *
 * `Rp 450 rb` / `Rp 450k` below a million, `Rp 1,55 jt` / `Rp 1.55m` above it.
 * Two decimals at most, trailing zeros dropped, so 1_550_000 reads as `1,55`
 * rather than `1,550`.
 */
function short(property: TokenName, locale: Locale, zone: RouteType = 'dalam_kota'): string {
  const value = PROPERTY_PRICING[property].baseRanges[zone][0];
  const formatter = new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
    maximumFractionDigits: 2,
  });

  if (value >= 1_000_000) {
    return `Rp ${formatter.format(value / 1_000_000)}${locale === 'id' ? ' jt' : 'm'}`;
  }

  return `Rp ${formatter.format(value / 1_000)}${locale === 'id' ? ' rb' : 'k'}`;
}

const TOKENS: Record<string, (locale: Locale) => string> = {
  // In-city Semarang bands — the numbers the homepage and service pages quote.
  '{kos}': () => from('kos'),
  '{rumah1}': () => band('rumah1'),
  '{rumah2}': () => band('rumah2'),
  '{kantor}': () => band('kantor'),
  // Inter-city entry prices, used by the price FAQ.
  '{antarKota}': () => from('kos', 'jateng_diy'),
  '{antarProvinsi}': () => from('kos', 'antar_provinsi'),
  // Abbreviated entry prices for the package cards.
  '{paketKos}': (locale) => short('kos', locale),
  '{paketRumah2}': (locale) => short('rumah2', locale),
};

/** `{kos}`, `{rumah1}`, `{antarProvinsi}` — digits are part of the names. */
const TOKEN_PATTERN = /\{[a-zA-Z0-9]+\}/g;

export function fillPriceTokens(text: string, locale: Locale = 'id'): string {
  return text.replace(TOKEN_PATTERN, (token) => TOKENS[token]?.(locale) ?? token);
}
