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
 * locale — `Rp 650 rb` in Indonesian, `Rp 650k` in English — while still
 * reading the number from `pricing.ts`, so the card cannot advertise a price
 * the estimator will not produce.
 */

type TokenName = 'kos' | 'rumah1' | 'rumah2';

/**
 * The published band for a token, or a build-time failure.
 *
 * Tokens only exist for cells we price publicly, and the site is statically
 * exported, so a token pointing at a quote-only cell fails the build instead of
 * rendering "Rp 0" or leaking `{…}` into a page.
 */
function requireBand(property: TokenName, zone: RouteType = 'dalam_kota') {
  const entry = PROPERTY_PRICING[property].baseRanges[zone];
  if (!entry) {
    throw new Error(
      `Price token used for ${property}/${zone}, which is quoted on request — write the sentence without a figure.`,
    );
  }
  return entry;
}

/** In-city band for a property type, always as `min – max`. */
function band(property: TokenName, zone: RouteType = 'dalam_kota'): string {
  const [min, max] = requireBand(property, zone);
  return formatIDRRange(min, max);
}

/** Entry price for a property type, as a single amount. */
function from(property: TokenName, zone: RouteType = 'dalam_kota'): string {
  return formatIDR(requireBand(property, zone)[0]);
}

/**
 * Abbreviated entry price for the package cards.
 *
 * `Rp 650 rb` / `Rp 650k` below a million, `Rp 1,95 jt` / `Rp 1.95m` above it.
 * Two decimals at most, trailing zeros dropped, so 1_950_000 reads as `1,95`
 * rather than `1,950`.
 */
function short(property: TokenName, locale: Locale, zone: RouteType = 'dalam_kota'): string {
  const value = requireBand(property, zone)[0];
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
  // Inter-city entry price for the cheapest published zone. There is no
  // `{antarProvinsi}` token on purpose: that zone has no public band.
  '{antarKota}': () => from('kos', 'jateng_diy'),
  // Abbreviated entry prices for the package cards.
  '{paketKos}': (locale) => short('kos', locale),
  '{paketRumah2}': (locale) => short('rumah2', locale),
};

/** `{kos}`, `{rumah1}`, `{antarKota}` — digits are part of the names. */
const TOKEN_PATTERN = /\{[a-zA-Z0-9]+\}/g;

export function fillPriceTokens(text: string, locale: Locale = 'id'): string {
  return text.replace(TOKEN_PATTERN, (token) => TOKENS[token]?.(locale) ?? token);
}
