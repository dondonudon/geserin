import type { Metadata } from 'next';
import { servicePath } from '@/config/services';
import { site } from '@/config/site';
import type { ServiceContent } from '@/content/services';

/**
 * Per-page metadata for an intent page.
 *
 * `title.absolute` is used on purpose: the root layout applies a `%s | Geserin`
 * template, and every service title already ends with the brand. Using the
 * template here would render "… | Geserin | Geserin".
 *
 * No `alternates.languages` are declared yet — there is no English counterpart
 * for these routes. Pointing `en` at `/en` would tell Google that an unrelated
 * homepage is the translation of this page.
 */
export function buildServiceMetadata(service: ServiceContent): Metadata {
  const path = servicePath(service.id);

  return {
    metadataBase: new URL(site.url),
    title: { absolute: service.meta.title },
    description: service.meta.description,
    keywords: [...service.meta.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url: path,
      siteName: site.name,
      title: service.meta.title,
      description: service.meta.description,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: service.meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.meta.title,
      description: service.meta.description,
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
