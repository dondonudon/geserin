import { describe, expect, it } from 'vitest';
import type { Dictionary } from '@/i18n/types';
import { localSummary, routeSummary } from '@/lib/page-summary';

/**
 * The summary paragraph is what answer engines quote, so a corridor without a
 * public band must produce a sentence that still reads as a sentence — never a
 * "mulai" followed by nothing.
 */

const dict = {
  locale: 'id',
  summary: {
    localPrices: 'Pindahan kos mulai {kos}, rumah 1–2 kamar {rumah1}.',
    routePrices: 'Untuk rute ini, pindahan kos mulai {min} dan rumah keluarga penuh sampai {max}.',
    routeQuote: 'Untuk rute ini, biaya dihitung menurut tujuan dan volume barang.',
    coverage: 'Melayani {areas}.',
  },
} as unknown as Dictionary;

describe('routeSummary', () => {
  it('quotes both ends of a published corridor band', () => {
    const text = routeSummary(dict, 'Pindah ke Solo.', { min: 1_500_000, max: 5_800_000 });

    expect(text).toContain('Rp 1.500.000');
    expect(text).toContain('Rp 5.800.000');
    expect(text).not.toMatch(/\{[a-zA-Z0-9]+\}/);
  });

  it('falls back to the quote sentence when the corridor has no band', () => {
    const text = routeSummary(dict, 'Pindah ke Jakarta.', null);

    expect(text).toContain('tujuan dan volume barang');
    expect(text).not.toMatch(/Rp \d/);
    expect(text).not.toContain('{min}');
  });

  it('always closes with the coverage sentence', () => {
    for (const estimate of [null, { min: 1_500_000, max: 5_800_000 }]) {
      const text = routeSummary(dict, 'Lead.', estimate);
      expect(text).toContain('Melayani');
      expect(text).not.toContain('{areas}');
    }
  });
});

describe('localSummary', () => {
  it('fills the in-city tokens from the matrix', () => {
    const text = localSummary(dict, 'Jasa pindah Semarang.');

    expect(text).toContain('Rp 650.000');
    expect(text).toContain('Rp 1.300.000');
    expect(text).not.toMatch(/\{[a-zA-Z0-9]+\}/);
  });
});
