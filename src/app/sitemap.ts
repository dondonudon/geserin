import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

/**
 * Both locales are listed with cross-linked `alternates.languages`, so Google
 * treats `/` and `/en` as translations of one page instead of duplicates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = {
    'id-ID': site.url,
    en: `${site.url}/en`,
  };

  return [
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
}
