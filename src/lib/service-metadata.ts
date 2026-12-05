import type { Metadata } from 'next';
import { routePath } from '@/config/routes';
import { site } from '@/config/site';
import { areaPath } from '@/config/areas';
import { GUIDE_HUB_PATH, guidePath } from '@/config/guides';
import { servicePath } from '@/config/services';
import { company } from '@/config/company';
import { EN_MOVERS_PATH, PRICE_PAGE_PATH } from '@/config/pages';
import type { RouteContent } from '@/content/routes';
import type { AreaContent } from '@/content/areas';
import type { GuideContent } from '@/content/guides';
import type { AboutPageContent } from '@/content/about-page';
import type { PricePageContent } from '@/content/pricing-page';
import type { EnMoversContent } from '@/content/en/movers';
import { fillPriceTokens } from '@/lib/price-tokens';
import type { ServiceContent } from '@/content/services';

interface IntentMeta {
  title: string;
  description: string;
  keywords: readonly string[];
}

/**
 * Metadata for a programmatic landing page.
 *
 * `title.absolute` is used on purpose: the root layout applies a `%s | Geserin`
 * template, and every page title already ends with the brand. Using the
 * template here would render "… | Geserin | Geserin".
 *
 * No `alternates.languages` are declared — there is no English counterpart for
 * these routes. Pointing `en` at `/en` would tell Google that an unrelated
 * homepage is the translation of this page.
 */
function buildIntentMetadata({
  meta,
  path,
  locale = 'id_ID',
}: {
  meta: IntentMeta;
  path: string;
  locale?: string;
}): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { absolute: meta.title },
    description: meta.description,
    keywords: [...meta.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale,
      url: path,
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/og-image.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export function buildServiceMetadata(service: ServiceContent): Metadata {
  return buildIntentMetadata({ meta: service.meta, path: servicePath(service.id) });
}

export function buildRouteMetadata(route: RouteContent): Metadata {
  return buildIntentMetadata({ meta: route.meta, path: routePath(route.id) });
}

export function buildAreaMetadata(area: AreaContent): Metadata {
  return buildIntentMetadata({ meta: area.meta, path: areaPath(area.id) });
}

export function buildGuideMetadata(guide: GuideContent): Metadata {
  return buildIntentMetadata({ meta: guide.meta, path: guidePath(guide.id) });
}

export function buildGuideHubMetadata(meta: IntentMeta): Metadata {
  return buildIntentMetadata({ meta, path: GUIDE_HUB_PATH });
}

/**
 * Price page metadata. The description in the content file carries `{kos}`-style
 * tokens, so it is filled here — a `{rumah1}` leaking into a search snippet is
 * the exact failure this indirection is meant to prevent.
 */
export function buildPriceMetadata(content: PricePageContent): Metadata {
  return buildIntentMetadata({
    meta: {
      ...content.meta,
      title: fillPriceTokens(content.meta.title),
      description: fillPriceTokens(content.meta.description),
    },
    path: PRICE_PAGE_PATH,
  });
}

export function buildAboutMetadata(content: AboutPageContent): Metadata {
  return buildIntentMetadata({ meta: content.meta, path: company.path });
}

/**
 * English expat page metadata.
 *
 * `locale: 'en_US'` is the only difference from the Indonesian intent pages —
 * and it is not cosmetic: without it the Open Graph block would announce
 * `id_ID` on an English page.
 *
 * No `alternates.languages`: this page answers an English query with no
 * Indonesian translation. Pointing `id-ID` at the Indonesian homepage would
 * claim `/` is a translation of an expat page that does not exist in Indonesian.
 * The English homepage keeps its own `/` ↔ `/en` pair in `buildMetadata`.
 */
export function buildEnMoversMetadata(page: EnMoversContent): Metadata {
  return buildIntentMetadata({
    meta: page.meta,
    path: EN_MOVERS_PATH,
    locale: 'en_US',
  });
}
