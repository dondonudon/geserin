import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    /** `Host` takes a bare hostname, not a URL (Yandex directive; Google ignores it). */
    host: new URL(site.url).host,
  };
}
