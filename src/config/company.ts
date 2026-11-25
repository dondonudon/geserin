/**
 * Facts about the business that appear on more than one surface.
 *
 * `legalName` is the piece that lets Google match the brand "Geserin" to a real
 * legal entity — it goes into the `MovingCompany` node next to the trading name,
 * and onto the About page. Keep the string identical to the one on the invoice
 * and any business registration; a variant here splits the entity.
 */
export const company = {
  brand: 'Geserin',
  legalName: 'PT Pindah Tanpa Drama',
  /** First year of trading. Stated plainly rather than implied. */
  foundedYear: 2026,
  /** Path of the About page. */
  path: '/tentang',
  languages: ['id', 'en'],
} as const;
