/**
 * Standalone pages that are not a service and not a corridor.
 *
 * Kept as constants so the sitemap, the footer link, the page module and the
 * JSON-LD builder cannot disagree about the path.
 */

/** Price reference page. See `src/content/pricing-page.ts` for the copy. */
export const PRICE_PAGE_PATH = '/harga-jasa-pindah-semarang';

/**
 * English landing page for expatriate and foreign-owned-office moves.
 * Path lives here so the sitemap, the page module and the internal links agree.
 */
export const EN_MOVERS_PATH = '/en/movers-semarang';
