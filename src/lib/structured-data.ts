import { site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';
import { mapsCanonicalUrl } from '@/lib/maps';

/**
 * JSON-LD for the landing page:
 * - MovingCompany → local pack / knowledge panel eligibility
 * - FAQPage      → rich results, mirrors the visible accordion
 * - WebSite      → sitelinks + language signal
 *
 * Built from the same dictionary as the visible page, so the structured data
 * can never advertise copy (or a language) the visitor does not see.
 */
export function buildHomeStructuredData(dict: Dictionary): unknown[] {
  const pageUrl = dict.path === '/' ? site.url : `${site.url}${dict.path}`;
  const organisationId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;

  const movingCompany = {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    '@id': organisationId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/assets/logo-geserin-light.svg`,
    image: `${site.url}/og-image.png`,
    description: dict.meta.description,
    telephone: `+${site.waNumber}`,
    email: site.email,
    priceRange: '$$',
    currenciesAccepted: 'IDR',
    /**
     * Address, coordinates and map all come from the owner's Google Business
     * Profile, so the NAP data here matches what Google already publishes.
     */
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.maps.address.street,
      addressLocality: site.maps.address.locality,
      addressRegion: site.maps.address.region,
      postalCode: site.maps.address.postalCode,
      addressCountry: site.maps.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.maps.latitude,
      longitude: site.maps.longitude,
    },
    hasMap: mapsCanonicalUrl(),
    sameAs: [mapsCanonicalUrl()],
    areaServed: site.serviceAreas.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        // Google reads a 24-hour business as 00:00–23:59.
        opens: '00:00',
        closes: '23:59',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${site.name} — ${dict.nav.packages}`,
      itemListElement: dict.packages.order.map((id) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: dict.packages.items[id].title },
      })),
    },
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: dict.ogLocale.replace('_', '-'),
    mainEntity: dict.faq.items.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: pageUrl,
    name: site.name,
    description: dict.meta.shortDescription,
    inLanguage: dict.ogLocale.replace('_', '-'),
    publisher: { '@id': organisationId },
  };

  return [movingCompany, website, faqPage];
}

/** Escape `<` so a stray tag in content can never break out of the script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
