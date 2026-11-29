import { describe, expect, it } from 'vitest';
import { EN_MOVERS } from '@/content/en/movers';
import { PRICE_PAGE } from '@/content/pricing-page';
import { ROUTE_CONTENT } from '@/content/routes';
import { SERVICE_CONTENT } from '@/content/services';
import type { Locale } from '@/i18n/types';
import { fillPriceTokens } from '@/lib/price-tokens';

/**
 * Tokens are the only way a rupiah figure reaches prose, so these tests guard
 * the two failure modes: a token rendering the wrong number, and a token with
 * no published cell leaking a literal `{…}` into a page.
 */

const CASES: ReadonlyArray<[token: string, locale: Locale, expected: string]> = [
  ['{kos}', 'id', 'Rp 650.000'],
  ['{rumah1}', 'id', 'Rp 1.300.000 – Rp 1.600.000'],
  ['{rumah2}', 'id', 'Rp 1.950.000 – Rp 2.500.000'],
  ['{antarKota}', 'id', 'Rp 1.500.000'],
  ['{paketKos}', 'id', 'Rp 650 rb'],
  ['{paketRumah2}', 'id', 'Rp 1,95 jt'],
  ['{paketKos}', 'en', 'Rp 650k'],
  ['{paketRumah2}', 'en', 'Rp 1.95m'],
];

function stringsIn(value: unknown, path = '$'): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => stringsIn(item, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => stringsIn(item, `${path}.${key}`));
  }
  return [];
}

describe('fillPriceTokens', () => {
  it.each(CASES)('fills %s for %s', (token, locale, expected) => {
    expect(fillPriceTokens(token, locale)).toBe(expected);
  });

  it('leaves a non-price token alone so another module can own it', () => {
    expect(fillPriceTokens('Melayani {areas}.')).toBe('Melayani {areas}.');
  });

  it('never renders a zero or an empty amount', () => {
    for (const [token, locale] of CASES) {
      expect(fillPriceTokens(token, locale), token).not.toMatch(/Rp 0\b/);
    }
  });
});

describe('content copy', () => {
  const pages = {
    PRICE_PAGE,
    EN_MOVERS,
    SERVICE_CONTENT,
    ROUTE_CONTENT,
  };

  it('has no token left unfilled anywhere in the copy', () => {
    const leftovers = Object.entries(pages).flatMap(([name, page]) =>
      stringsIn(page, name).flatMap(([path, text]) => {
        const filled = fillPriceTokens(text);
        const match = filled.match(/\{[a-zA-Z0-9]+\}/);
        return match ? [`${path} → ${match[0]}`] : [];
      }),
    );

    expect(leftovers).toEqual([]);
  });
});
