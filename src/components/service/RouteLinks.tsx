import { LinkGrid, type LinkCard } from '@/components/service/LinkGrid';
import { routePath } from '@/config/routes';
import type { Dictionary, CorridorId } from '@/i18n/types';

interface RouteLinksProps {
  dict: Dictionary;
  ids: readonly CorridorId[];
  headingId: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: 'slate' | 'white';
}

/**
 * Inter-city link grid. Used three times:
 * - the `/jasa-pindah-antar-kota` hub, linking to all seven corridors (this is
 *   what makes the routes reachable by a crawler at all);
 * - each route page, linking to three siblings so the routes form a mesh
 *   instead of seven orphan leaves;
 * - the Indonesian homepage, so the corridors are reachable from the site's
 *   strongest page rather than only through the hub.
 */
export function RouteLinks({
  dict,
  ids,
  headingId,
  eyebrow,
  title,
  description,
  tone = 'white',
}: RouteLinksProps) {
  const cards: LinkCard[] = ids.map((id) => ({
    href: routePath(id),
    ...dict.routes.items[id],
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
