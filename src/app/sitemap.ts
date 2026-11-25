import type { MetadataRoute } from 'next';
import { ROUTE_ORDER, routePath } from '@/config/routes';
import { SERVICE_SLUG } from '@/config/services';
import { site } from '@/config/site';

/**
 * Sitemap for both locales plus the Indonesian intent pages.
 *
 * The two locale URLs are cross-linked as `alternates.languages`, so Google
 * treats `/` and `/en` as translations of one page instead of duplicates. The
 * intent pages declare no alternates on purpose: there is no English version
 * yet, and pointing `en` at `/en` would misdescribe them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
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
  ];

  const services: MetadataRoute.Sitemap = Object.values(SERVICE_SLUG).map((slug) => ({
    url: `${site.url}/${slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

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

  return [...home, ...services, ...routes];
}
