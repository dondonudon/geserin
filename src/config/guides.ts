/**
 * Guide registry.
 *
 * Guides are editorial pages under `/panduan`, separate from the commercial
 * intent pages. They exist to answer the questions the service pages only have
 * room to mention — checklists, cost anatomy, packing technique — and to earn
 * links that a sales page cannot. One route per guide, listed on `/panduan`
 * and in the sitemap; no guide is a dead end.
 */

export type GuideId =
  | 'pindah-kos-checklist'
  | 'biaya-pindah-semarang'
  | 'pindah-rumah-checklist'
  | 'packing-barang-pecah-belah'
  | 'pindah-kantor-checklist';

export const GUIDE_HUB_PATH = '/panduan';

export const GUIDE_SLUG: Record<GuideId, string> = {
  'pindah-kos-checklist': 'checklist-pindah-kos-semarang',
  'biaya-pindah-semarang': 'biaya-pindah-semarang',
  'pindah-rumah-checklist': 'checklist-pindah-rumah-semarang',
  'packing-barang-pecah-belah': 'cara-packing-barang-pecah-belah',
  'pindah-kantor-checklist': 'checklist-pindah-kantor-semarang',
};

export const GUIDE_ORDER: readonly GuideId[] = [
  'pindah-kos-checklist',
  'biaya-pindah-semarang',
  'pindah-rumah-checklist',
  'packing-barang-pecah-belah',
  'pindah-kantor-checklist',
];

export function guidePath(id: GuideId): string {
  return `${GUIDE_HUB_PATH}/${GUIDE_SLUG[id]}`;
}
