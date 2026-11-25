import { LinkGrid, type LinkCard } from '@/components/service/LinkGrid';
import { servicePath } from '@/config/services';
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
 * - homepage, linking to all six intent pages (this is what gives them crawl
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
  const cards: LinkCard[] = ids.map((id) => ({
    href: servicePath(id),
    ...dict.services.items[id],
  }));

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
