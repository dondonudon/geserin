import type { MetadataRoute } from 'next';
import { company } from '@/config/company';
import { AREA_ORDER, areaPath } from '@/config/areas';
import { GUIDE_HUB_PATH, GUIDE_ORDER, guidePath } from '@/config/guides';
import { EN_MOVERS_PATH, PRICE_PAGE_PATH } from '@/config/pages';
import { ROUTE_ORDER, routePath } from '@/config/routes';
import { SERVICE_SLUG } from '@/config/services';
import { site } from '@/config/site';

/**
 * Sitemap for both locales, the Indonesian intent pages, the local area pages,
 * the editorial guides, the price page and the inter-city corridors.
 *
 * The two locale URLs are cross-linked as `alternates.languages`, so Google
 * treats `/` and `/en` as translations of one page instead of duplicates. The
 * others declare no alternates on purpose: there is no English version, and
 * pointing `en` at `/en` would misdescribe them.
 *
 * `lastModified` is a fixed content revision date, not `new Date()`. A sitemap
 * that claims every page changed seconds ago, on every request, is a signal
 * Google learns to ignore — and it is simply untrue. Bump this constant when
 * page copy actually changes.
 */
const CONTENT_UPDATED_AT = '2026-12-05';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED_AT;
  const languages = {
    'id-ID': site.url,
    en: `${site.url}/en`,
  };

  const home: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${site.url}/en`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
    },
    /**
     * The English intent page. No `alternates`: it answers an English query and
     * has no Indonesian counterpart — the Indonesian equivalent of this intent
     * is split across six `/jasa-pindah-*` pages, none of which is a translation.
     */
    {
      url: `${site.url}${EN_MOVERS_PATH}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const services: MetadataRoute.Sitemap = Object.values(SERVICE_SLUG).map((slug) => ({
    url: `${site.url}/${slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const pricePage: MetadataRoute.Sitemap = [
    {
      url: `${site.url}${PRICE_PAGE_PATH}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${site.url}${company.path}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ];

  /**
   * Local area pages. They answer a place-specific query and link to the
   * service pages, so they sit one step below the service cluster.
   */
  const areas: MetadataRoute.Sitemap = AREA_ORDER.map((id) => ({
    url: `${site.url}${areaPath(id)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  /**
   * Editorial guides. The hub is the crawl entry; each guide is one level below
   * it. Guides change when their copy is revised, so they share the content
   * revision date rather than pretending to be news.
   */
  const guidePages: MetadataRoute.Sitemap = GUIDE_ORDER.map((id) => ({
    url: `${site.url}${guidePath(id)}`,
    lastModified,
    changeFrequency: 'yearly',
    priority: 0.6,
  }));
  const guides: MetadataRoute.Sitemap = [
    {
      url: `${site.url}${GUIDE_HUB_PATH}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...guidePages,
  ];

  /**
   * Route pages sit one level below the inter-city hub, so they get a slightly
   * lower priority than the service pages that link to them.
   */
  const routes: MetadataRoute.Sitemap = ROUTE_ORDER.map((id) => ({
    url: `${site.url}${routePath(id)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...home, ...services, ...areas, ...guides, ...pricePage, ...routes];
}
