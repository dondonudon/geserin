import { site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';
import { formatIDR } from '@/lib/formatters';
import { fillPriceTokens } from '@/lib/price-tokens';

/**
 * Builds the answer-first paragraph rendered under each hero.
 *
 * The shape is deliberate and boring: a self-contained subject sentence, the
 * numbers, then coverage. That is the form answer engines lift — one paragraph
 * that survives being quoted out of context. A hero slogan does not.
 *
 * The caller supplies the qualitative lead; every number is assembled here from
 * `pricing.ts` and `site.ts`, so a summary can never advertise a price the
 * estimator would not produce.
 */

function serviceAreas(dict: Dictionary): string {
  return new Intl.ListFormat(dict.locale === 'id' ? 'id-ID' : 'en-GB', {
    style: 'long',
    type: 'conjunction',
  }).format([...site.serviceAreas]);
}

function assemble(dict: Dictionary, parts: readonly string[]): string {
  return parts
    .map((part) => fillPriceTokens(part))
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join(' ');
}

/** In-city page: any of the `jasa-pindah-*-semarang` intents. */
export function localSummary(dict: Dictionary, lead: string): string {
  return assemble(dict, [
    lead,
    dict.summary.localPrices,
    dict.summary.coverage.replace('{areas}', serviceAreas(dict)),
  ]);
}

/**
 * Inter-city corridor page: the band belongs to that one route.
 *
 * A corridor we do not price publicly (`estimate === null`) gets the quote
 * sentence instead — the paragraph must never end up with a dangling "mulai".
 */
export function routeSummary(
  dict: Dictionary,
  lead: string,
  estimate: { min: number; max: number } | null,
): string {
  const prices = estimate
    ? dict.summary.routePrices
        .replace('{min}', formatIDR(estimate.min))
        .replace('{max}', formatIDR(estimate.max))
    : dict.summary.routeQuote;

  return assemble(dict, [lead, prices, dict.summary.coverage.replace('{areas}', serviceAreas(dict))]);
}
