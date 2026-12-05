import { company } from '@/config/company';
import { EN_MOVERS_PATH, PRICE_PAGE_PATH } from '@/config/pages';
import { PROPERTY_PRICING, PROPERTY_ORDER } from '@/config/pricing';
import { routeEstimate, routePath } from '@/config/routes';
import { areaEstimate, areaPath } from '@/config/areas';
import { GUIDE_HUB_PATH, guidePath } from '@/config/guides';
import { serviceEstimate, servicePath } from '@/config/services';
import type { EnMoversContent } from '@/content/en/movers';
import type { AreaContent } from '@/content/areas';
import type { GuideContent } from '@/content/guides';
import type { RouteContent } from '@/content/routes';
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
    /** Trading name and legal entity, so Google can merge the two. */
    legalName: company.legalName,
    url: site.url,
    logo: `${site.url}/assets/logo-geserin-light.svg`,
    image: `${site.url}/og-image.png`,
    description: dict.meta.description,
    telephone: `+${site.waNumber}`,
    email: site.email,
    /**
     * Machine-readable contact facts. `availableLanguage` is the part answer
     * engines use when deciding whether to surface us for an English query, and
     * `hoursAvailable` matches the 24-hour profile the page states.
     */
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${site.waNumber}`,
      email: site.email,
      contactType: 'customer service',
      availableLanguage: ['id', 'en'],
      areaServed: 'ID',
      hoursAvailable: {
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
        opens: '00:00',
        closes: '23:59',
      },
    },
    knowsLanguage: ['id', 'en'],
    /** Registered in 2026 — stated plainly rather than left for a guess. */
    foundingDate: String(company.foundedYear),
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
    /**
     * `sameAs` is the entity-consolidation signal: the Maps listing and the
     * Instagram profile describe the same business, so both are listed. The
     * Instagram URL is also on the Business Profile itself, which lets Google
     * match the two independently of this page.
     */
    sameAs: [mapsCanonicalUrl(), site.social.instagram],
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
 * The page's own `Service` node. Shared by the intent pages and the inter-city
 * route pages: both sell one service at one price band, and the markup has to
 * carry the same numbers the page renders.
 */
function serviceNode({
  dict,
  url,
  name,
  serviceType,
  description,
  estimate,
  areaServed,
}: {
  dict: Dictionary;
  url: string;
  name: string;
  serviceType: string;
  description: string;
  estimate: { min: number; max: number } | null;
  /** Cities served beyond the Semarang base list, e.g. a route destination. */
  areaServed?: readonly string[];
}) {
  const priced = estimate !== null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}/#service`,
    name,
    serviceType,
    description,
    url,
    image: `${site.url}/og-image.png`,
    inLanguage: dict.ogLocale.replace('_', '-'),
    provider: { '@id': organisationId() },
    areaServed: [...site.serviceAreas, ...(areaServed ?? [])].map((city) => ({
      '@type': 'AdministrativeArea',
      name: city,
    })),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: url,
      servicePhone: `+${site.waNumber}`,
    },
    // No `offers` for a quote-only page: publishing a number the page does not
    // show is exactly the drift this shared node exists to prevent.
    ...(priced
      ? {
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
        }
      : {}),
  };
}

function breadcrumbNode(trail: readonly { name: string; item?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      ...(entry.item ? { item: entry.item } : {}),
    })),
  };
}

function faqNode(dict: Dictionary, entries: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: dict.ogLocale.replace('_', '-'),
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };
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

  return [
    organisationNode(dict),
    serviceNode({
      dict,
      url,
      name: service.hero.h1,
      serviceType: service.serviceType,
      description: service.meta.description,
      estimate: serviceEstimate(service.id),
    }),
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: site.url },
      { name: dict.services.items[service.id].title, item: url },
    ]),
    faqNode(dict, service.faq),
  ];
}

/**
 * Local area graph: organization + the area's own `Service` + breadcrumb + FAQ.
 * The `Service` node carries the same zone band the hero renders, and the
 * city is added to `areaServed` so the markup does not claim only Semarang.
 */
export function buildAreaStructuredData(dict: Dictionary, area: AreaContent): unknown[] {
  const url = `${site.url}${areaPath(area.id)}`;

  return [
    organisationNode(dict),
    serviceNode({
      dict,
      url,
      name: area.hero.h1,
      serviceType: area.serviceType,
      description: area.meta.description,
      estimate: areaEstimate(area.id),
      areaServed: [area.city],
    }),
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: site.url },
      { name: area.title, item: url },
    ]),
    faqNode(dict, area.faq),
  ];
}

/**
 * Editorial guide graph: organization + `Article` + breadcrumb + FAQ.
 *
 * The article is an editorial object, not a `Service`: it has no offer and no
 * price, so adding a `Service` node here would claim the guide sells something.
 * The `dateModified` is the content's own updated date, not the request time.
 */
export function buildGuideStructuredData(dict: Dictionary, guide: GuideContent): unknown[] {
  const url = `${site.url}${guidePath(guide.id)}`;

  return [
    organisationNode(dict),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.meta.description,
      inLanguage: 'id-ID',
      datePublished: '2026-11-23',
      dateModified: guide.updated,
      author: { '@id': organisationId() },
      publisher: { '@id': organisationId() },
      mainEntityOfPage: url,
      image: `${site.url}/og-image.png`,
    },
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: site.url },
      { name: 'Panduan', item: `${site.url}${GUIDE_HUB_PATH}` },
      { name: guide.title, item: url },
    ]),
    faqNode(dict, guide.faq),
  ];
}

/**
 * Inter-city route graph. Same shape as a service page, but the breadcrumb has
 * three levels (home → hub → corridor) and the destination city is added to
 * `areaServed`, because a Semarang–Jakarta page that only claims Semarang is
 * describing the wrong service.
 */
export function buildRouteStructuredData(dict: Dictionary, route: RouteContent): unknown[] {
  const url = `${site.url}${routePath(route.id)}`;
  const hubUrl = `${site.url}${servicePath('antar-kota')}`;

  return [
    organisationNode(dict),
    serviceNode({
      dict,
      url,
      name: route.hero.h1,
      serviceType: route.serviceType,
      description: route.meta.description,
      estimate: routeEstimate(route.id),
      areaServed: [route.destination],
    }),
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: site.url },
      { name: dict.services.items['antar-kota'].title, item: hubUrl },
      { name: dict.routes.items[route.id].title, item: url },
    ]),
    faqNode(dict, route.faq),
  ];
}

/**
 * English expat page graph.
 *
 * Same shape as a service page, with two differences that matter:
 *
 * - `inLanguage` comes from the English dictionary, so the node says `en-US`
 *   rather than claiming the Indonesian locale.
 * - the breadcrumb starts at `/en`, not `/`, because the English homepage is
 *   the parent of this page in the crawl path an English visitor follows.
 *
 * The price band is read from the same `PROPERTY_PRICING` matrix the page
 * renders, so an English visitor cannot be shown a band a local visitor is not.
 */
export function buildEnMoversStructuredData(
  dict: Dictionary,
  page: EnMoversContent,
  faq: readonly { question: string; answer: string }[],
): unknown[] {
  const url = `${site.url}${EN_MOVERS_PATH}`;
  const floor = PROPERTY_PRICING.kos.baseRanges.dalam_kota;
  const ceiling = PROPERTY_PRICING.rumah2.baseRanges.dalam_kota;

  return [
    organisationNode(dict),
    serviceNode({
      dict,
      url,
      name: page.hero.h1,
      serviceType: page.estimate.serviceType,
      description: page.meta.description,
      estimate: floor && ceiling ? { min: floor[0], max: ceiling[1] } : null,
    }),
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: `${site.url}/en` },
      { name: 'Movers in Semarang', item: url },
    ]),
    faqNode(dict, faq),
  ];
}

/**
 * Price reference page graph.
 *
 * A price page has no single estimate, so instead of one `Offer` it publishes an
 * `OfferCatalog`: one entry per property type that has a published in-city band.
 * That is the shape an answer engine reads a price matrix from, and it carries
 * the same numbers the page renders.
 */
export function buildPriceStructuredData(
  dict: Dictionary,
  faq: readonly { question: string; answer: string }[],
): unknown[] {
  const url = `${site.url}${PRICE_PAGE_PATH}`;

  const priceList = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}/#price-list`,
    name: 'Daftar Harga Jasa Pindah Semarang',
    serviceType: 'Jasa Pindah',
    url,
    inLanguage: dict.ogLocale.replace('_', '-'),
    provider: { '@id': organisationId() },
    areaServed: site.serviceAreas.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Kisaran harga menurut jenis properti, dalam kota Semarang',
      // Quote-only types (kantor) are left out: an OfferCatalog entry without a
      // number would either lie or repeat the site's silence to machines.
      itemListElement: PROPERTY_ORDER.flatMap((property) => {
        const band = PROPERTY_PRICING[property].baseRanges.dalam_kota;
        if (!band) return [];

        const [minPrice, maxPrice] = band;

        return [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: dict.estimator.properties[property].label,
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice,
              maxPrice,
              priceCurrency: 'IDR',
            },
          },
        ];
      }),
    },
  };

  return [
    organisationNode(dict),
    priceList,
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: site.url },
      { name: 'Harga', item: url },
    ]),
    faqNode(dict, faq),
  ];
}

/** Escape `<` so a stray tag in content can never break out of the script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * About page graph: organisation + an `AboutPage` that points at it + breadcrumb
 * + FAQ. `AboutPage.mainEntity` is what tells a parser that this page is *the*
 * description of the business, rather than another service page.
 */
export function buildAboutStructuredData(
  dict: Dictionary,
  faq: readonly { question: string; answer: string }[],
): unknown[] {
  const url = `${site.url}${company.path}`;

  const aboutPage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${url}/#about`,
    url,
    name: `Tentang ${company.brand}`,
    inLanguage: dict.ogLocale.replace('_', '-'),
    mainEntity: { '@id': organisationId() },
  };

  return [
    organisationNode(dict),
    aboutPage,
    breadcrumbNode([
      { name: dict.services.breadcrumbHome, item: site.url },
      { name: 'Tentang', item: url },
    ]),
    faqNode(dict, faq),
  ];
}
