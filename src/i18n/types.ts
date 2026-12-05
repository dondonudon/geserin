/**
 * Dictionary contract.
 *
 * `Dictionary` is the shape every locale must satisfy, so TypeScript fails the
 * build the moment a translation drops a field. The Indonesian dictionary is
 * the canonical one; `en.ts` is typed `satisfies Dictionary`.
 *
 * Nothing in here may be a function: dictionaries cross the server/client
 * boundary as plain props, and functions are not serialisable.
 */

export type Locale = 'id' | 'en';

/** Hero headline fragments; `accent` paints the phrase emerald. */
export interface HeadlinePart {
  text: string;
  accent?: boolean;
  /** Force a line break before this fragment on wide screens. */
  break?: boolean;
}

/** Inline emphasis inside a paragraph. */
export interface RichTextPart {
  text: string;
  strong?: boolean;
  em?: boolean;
}

export type HeroIntentKey = 'default' | 'kos' | 'kantor' | 'rumah';

export type PropertyId = 'kos' | 'rumah1' | 'rumah2' | 'kantor';
export type RouteId = 'dalam_kota' | 'jateng_diy' | 'antar_provinsi';

export type TrustId = 'safe' | 'fleet' | 'price';
export type ChecklistId = 'furniture' | 'boxing' | 'loading' | 'unload';
export type DifferentiatorId = 'packing' | 'price' | 'assembly' | 'inventory';
export type PackageId = 'kos' | 'rumah2' | 'kantor';
/** Intent pages under `/jasa-pindah-*`. Routes live in `src/config/services.ts`. */
export type ServiceId =
  | 'rumah'
  | 'kantor'
  | 'kos'
  | 'apartemen'
  | 'murah'
  | 'packing'
  | 'antar-kota';
/** Inter-city pages under `/jasa-pindah-semarang-*`. Routes in `src/config/routes.ts`. */
export type CorridorId = 'jakarta' | 'surabaya' | 'bandung' | 'solo' | 'jogja' | 'malang' | 'bali';
export type StepId = 'consult' | 'lock' | 'load' | 'deliver';
export type CoverageId = 'semarang' | 'jateng' | 'antar';
export type NavKey = 'why' | 'packages' | 'estimator' | 'process' | 'coverage' | 'faq';

export interface Dictionary {
  locale: Locale;
  /** Value for `<html lang>`. */
  htmlLang: string;
  /** Open Graph locale, e.g. `id_ID`. */
  ogLocale: string;
  /** Canonical path of this locale. */
  path: string;
  /** Path of the other locale (used by the switcher). */
  alternatePath: string;

  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
    ogImageAlt: string;
    shortDescription: string;
  };

  a11y: {
    skipToContent: string;
    primaryNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
    backToHome: string;
    languageLabel: string;
    /** `{number}` is replaced with the human-readable WhatsApp number. */
    waChatAria: string;
  };

  nav: Record<NavKey, string>;

  cta: {
    consult: string;
    consultLong: string;
    survey: string;
    calculate: string;
    calculateShort: string;
    chat: string;
    checkPrice: string;
    askRoute: string;
    askAdmin: string;
  };

  /** Pre-filled WhatsApp bodies, one per entry point. */
  wa: {
    navbar: string;
    mobileMenu: string;
    hero: string;
    coverage: string;
    faq: string;
    footer: string;
    stickyBar: string;
    notFound: string;
  };

  hero: {
    badges: Record<HeroIntentKey, string>;
    headlines: Record<HeroIntentKey, readonly HeadlinePart[]>;
    intro: readonly RichTextPart[];
    microcopy: string;
    trust: Record<TrustId, { title: string; caption: string }>;
    trustOrder: readonly TrustId[];
    card: {
      eyebrow: string;
      title: string;
      badge: string;
      origin: string;
      destination: string;
      checklist: Record<ChecklistId, { title: string; description: string }>;
      checklistOrder: readonly ChecklistId[];
      crewTitle: string;
      crewCaption: string;
    };
  };

  differentiators: {
    eyebrow: string;
    title: string;
    description: string;
    order: readonly DifferentiatorId[];
    items: Record<DifferentiatorId, { title: string; description: string }>;
  };

  packages: {
    eyebrow: string;
    title: string;
    description: string;
    featuredBadge: string;
    footnote: string;
    /** Link line under the package grid, pointing at the price reference page. */
    priceLink: string;
    order: readonly PackageId[];
    items: Record<
      PackageId,
      {
        eyebrow: string;
        title: string;
        description: string;
        priceLabel: string;
        price: string;
        priceNote: string;
        features: readonly string[];
        cta: string;
      }
    >;
  };

  /**
   * Copy for the intent-page grid (homepage + service pages) and the footer
   * service column. Long-form page bodies live in `src/content/services.ts`.
   */
  services: {
    eyebrow: string;
    title: string;
    description: string;
    order: readonly ServiceId[];
    items: Record<
      ServiceId,
      { title: string; description: string; ctaLabel: string }
    >;
    footerHeading: string;
    /** Footer link to the price reference page. */
    priceLabel: string;
    relatedHeading: string;
    relatedDescription: string;
    breadcrumbHome: string;
    breadcrumbLabel: string;
  };

  /**
   * Copy for the inter-city route pages and the grids that link them.
   * Long-form route bodies live in `src/content/routes.ts`.
   */
  routes: {
    eyebrow: string;
    title: string;
    description: string;
    /** Screen-reader heading for the route summary strip. */
    factsHeading: string;
    items: Record<
      CorridorId,
      { title: string; description: string; ctaLabel: string }
    >;
    relatedHeading: string;
    relatedDescription: string;
    /** Footer list heading; the route pages are otherwise unreachable sitewide. */
    footerHeading: string;
  };

  estimator: {
    eyebrow: string;
    title: string;
    description: string;
    propertyLegend: string;
    routeLegend: string;
    addonsLegend: string;
    destinationLabel: string;
    destinationOptional: string;
    destinationPlaceholder: string;
    destinationHelper: string;
    dateLabel: string;
    dateNote: string;
    contactLegend: string;
    contactOptional: string;
    contactHelper: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addons: {
      packing: { title: string; description: string; feeLabel: string };
      furniture: { title: string; description: string; feeLabel: string };
    };
    /** Shown in the WhatsApp payload when no add-on is selected. */
    noAddons: string;
    resultEyebrow: string;
    fleetLabel: string;
    crewLabel: string;
    protectionLabel: string;
    protectionValue: string;
    priceLabel: string;
    /** Label swapped in for `priceLabel` when the pair has no published band. */
    quoteLabel: string;
    /** Value shown instead of a rupiah range, e.g. "Penawaran sesuai tujuan". */
    quoteRange: string;
    /** Explains the silence and sends the visitor to WhatsApp. */
    quoteNote: string;
    /** Price-table cell for a quote-only property/zone pair. */
    quoteCell: string;
    /** Estimator WhatsApp payload line when no range is published. */
    quoteMessage: string;
    note: string;
    zoneLabel: string;
    destinationSummaryLabel: string;
    cta: string;
    subtext: string;
    properties: Record<PropertyId, { label: string; subtitle: string; fleet: string; crew: string }>;
    routes: Record<RouteId, { label: string; segmentLabel: string; hint: string }>;
    message: {
      intro: string;
      property: string;
      route: string;
      destination: string;
      fleet: string;
      addons: string;
      date: string;
      estimate: string;
      emptyDestination: string;
      emptyDate: string;
      outro: string;
    };
  };

  process: {
    eyebrow: string;
    title: string;
    order: readonly StepId[];
    steps: Record<StepId, { title: string; description: string }>;
  };

  coverage: {
    eyebrow: string;
    title: string;
    description: string;
    order: readonly CoverageId[];
    areas: Record<CoverageId, { title: string; subtitle: string }>;
    fallbackTitle: string;
    fallbackDescription: string;
    mapTitle: string;
    mapCta: string;
    mapNote: string;
    mapFrameTitle: string;
  };

  faq: {
    eyebrow: string;
    title: string;
    items: readonly { id: string; question: string; answer: string }[];
    helpTitle: string;
    helpDescription: string;
  };

  /**
   * Copy for the Google reviews section. Rendered only when the Places API
   * returns at least one review, so there is no empty state string.
   */
  reviews: {
    eyebrow: string;
    title: string;
    description: string;
    ratingOutOfFive: string;
    countSuffix: string;
    sourceLabel: string;
    viewAllLabel: string;
    /** `{rating}` is replaced with the numeric rating. */
    starsAria: string;
  };

  /**
   * Answer-first summary rendered under the hero of every commercial page.
   *
   * Prices are placeholders (`{kos}`, `{rumah1}`, …) filled from `pricing.ts` by
   * `fillPriceTokens()`, so a summary can never quote a number the estimator
   * does not produce. This block exists because answer engines lift one
   * self-contained paragraph with numbers, and a hero slogan is not liftable.
   */
  summary: {
    label: string;
    homeLead: string;
    /** `{kos}` `{rumah1}` `{rumah2}` — in-city bands. */
    localPrices: string;
    /** `{min}` `{max}` — this corridor's bands. */
    routePrices: string;
    /** Stands in for `routePrices` on a corridor with no published band. */
    routeQuote: string;
    /** `{areas}` — joined from `site.serviceAreas` in the page language. */
    coverage: string;
  };

  footer: {
    tagline: string;
    /** Link to the About page, which is a page rather than an anchor. */
    aboutLabel: string;
    serviceLine: string;
    contactHeading: string;
    mapsLabel: string;
    hours: string;
    /** `{year}` is replaced with the current year. */
    copyright: string;
    /**
     * Legal-entity attribution for the bottom bar. `{legalName}` is substituted
     * from `config/company` so the footer can never drift from the invoice.
     */
    operatedBy: string;
    bottomLine: string;
  };

  notFound: {
    title: string;
    description: string;
  };

  /**
   * Copy for `/review`, the short link every review ask points at.
   *
   * Humans are redirected to Google by `src/proxy.ts` before this ever renders,
   * so the visible card is a fallback — but the metadata is what link previews
   * (WhatsApp, Telegram, Slack) actually read, which is why it lives here.
   */
  review: {
    metaTitle: string;
    metaDescription: string;
    ogImageAlt: string;
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    note: string;
  };
}
