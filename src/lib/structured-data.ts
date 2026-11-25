import { serviceEstimate, servicePath } from '@/config/services';
import type { ServiceContent } from '@/content/services';
import { site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';
import { mapsCanonicalUrl } from '@/lib/maps';

/**
 * JSON-LD builders.
 *
 * Everything is generated from the same objects the page renders, so the
 * structured data can never advertise copy, a language, or a price the visitor
 * does not see. Every page emits one `MovingCompany` node with the same `@id`,
 * which is what lets Google merge the pages into a single organisation entity
 * instead of treating each route as a separate business.
 */

function organisationId(): string {
  return `${site.url}/#organization`;
}

function organisationNode(dict: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    '@id': organisationId(),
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
}

export function buildHomeStructuredData(dict: Dictionary): unknown[] {
  const websiteId = `${site.url}/#website`;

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

  /**
   * One WebSite entity for the whole property, shared by both locales.
   * `url` must stay the root homepage: claiming `/en` under the same `@id`
   * told Google two different URLs were the same site, which weakens the
   * site-name signal that renders above a search result.
   */
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.url,
    name: site.name,
    description: dict.meta.shortDescription,
    inLanguage: ['id-ID', 'en-US'],
    publisher: { '@id': organisationId() },
  };

  return [organisationNode(dict), website, faqPage];
}

/**
 * Intent-page graph: organization + the page's own `Service` + breadcrumb +
 * FAQ. The `Service` node carries the same price range the page renders, so the
 * estimate and the markup cannot drift apart.
 */
export function buildServiceStructuredData(
  dict: Dictionary,
  service: ServiceContent,
): unknown[] {
  const url = `${site.url}${servicePath(service.id)}`;
  const estimate = serviceEstimate(service.id);

  const serviceNode = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}/#service`,
    name: service.hero.h1,
    serviceType: service.serviceType,
    description: service.meta.description,
    url,
    inLanguage: dict.ogLocale.replace('_', '-'),
    provider: { '@id': organisationId() },
    areaServed: site.serviceAreas.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: url,
      servicePhone: `+${site.waNumber}`,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
      url,
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: estimate.min,
        maxPrice: estimate.max,
        priceCurrency: 'IDR',
      },
    },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: dict.services.breadcrumbHome,
        item: site.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: dict.services.items[service.id].title,
        item: url,
      },
    ],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: dict.ogLocale.replace('_', '-'),
    mainEntity: service.faq.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };

  return [organisationNode(dict), serviceNode, breadcrumb, faqPage];
}

/** Escape `<` so a stray tag in content can never break out of the script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
