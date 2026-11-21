import type { PropertyType } from '@/config/pricing';

export type ServiceIntent = 'kos' | 'kantor' | 'rumah';

/**
 * Google Search Ads message-match.
 * `?layanan=kantor|kos|rumah` swaps the hero badge + headline (copy lives in
 * `dict.hero.badges` / `dict.hero.headlines`) and pre-selects the matching
 * estimator tier. Anchors and copy stay language-neutral so the same URL works
 * after a language switch.
 */
export const SERVICE_INTENTS: Record<ServiceIntent, { property: PropertyType }> = {
  kantor: { property: 'kantor' },
  kos: { property: 'kos' },
  rumah: { property: 'rumah2' },
};

export function resolveServiceIntent(value: string | null): ServiceIntent | null {
  if (!value) return null;
  const key = value.toLowerCase();
  if (key === 'kantor' || key === 'kos' || key === 'rumah') {
    return key;
  }
  return null;
}
