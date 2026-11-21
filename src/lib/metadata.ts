import type { Metadata, Viewport } from 'next';
import { site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';

/**
 * Per-locale metadata.
 *
 * Both locales are declared as alternates of each other, so Google serves the
 * right language instead of treating `/en` as duplicate content. `x-default`
 * points at Indonesian because `/` is the default entry point.
 */
export function buildMetadata(dict: Dictionary): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: '%s | Geserin',
    },
    description: dict.meta.description,
    applicationName: site.name,
    category: 'moving services',
    keywords: [...dict.meta.keywords],
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    alternates: {
      canonical: dict.path,
      languages: {
        'id-ID': '/',
        en: '/en',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      locale: dict.ogLocale,
      url: dict.path,
      siteName: site.name,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: dict.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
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
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      shortcut: '/icon.svg',
      apple: '/apple-touch-icon.png',
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F172A',
  colorScheme: 'light',
};
