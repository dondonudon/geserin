import { LinkGrid, type LinkCard } from '@/components/service/LinkGrid';
import { servicePath } from '@/config/services';
import { fillPriceTokens } from '@/lib/price-tokens';
import type { Dictionary, ServiceId } from '@/i18n/types';

interface ServiceLinksProps {
  dict: Dictionary;
  ids: readonly ServiceId[];
  headingId: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: 'slate' | 'white';
}

/**
 * Service-page link grid. Used twice:
 * - homepage, linking to all seven intent pages (this is what gives them crawl
 *   depth and keyword-bearing anchor text);
 * - intent pages, linking to three siblings so no page is a dead end.
 */
export function ServiceLinks({
  dict,
  ids,
  headingId,
  eyebrow,
  title,
  description,
  tone = 'white',
}: ServiceLinksProps) {
  const cards: LinkCard[] = ids.map((id) => {
    const item = dict.services.items[id];

    return {
      href: servicePath(id),
      ...item,
      /**
       * Card descriptions may quote a price (`from {paketKos}`), so the token
       * is filled here — the dictionary is not allowed to hold a rupiah figure
       * that `pricing.ts` could contradict.
       */
      description: fillPriceTokens(item.description, dict.locale),
    };
  });

  return (
    <LinkGrid
      cards={cards}
      headingId={headingId}
      eyebrow={eyebrow}
      title={title}
      description={description}
      tone={tone}
    />
  );
}
