import { CoverageSection } from '@/components/CoverageSection';
import { CostEstimatorSection } from '@/components/estimator/CostEstimatorSection';
import { EstimatorProvider } from '@/components/estimator/EstimatorProvider';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { ReviewsSection } from '@/components/ReviewsSection';
import { IntentHero } from '@/components/service/IntentHero';
import { RouteFacts } from '@/components/service/RouteFacts';
import { RouteLinks } from '@/components/service/RouteLinks';
import { ServiceIncludes } from '@/components/service/ServiceIncludes';
import { ServiceIntro } from '@/components/service/ServiceIntro';
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import { routeEstimate } from '@/config/routes';
import { servicePath } from '@/config/services';
import type { RouteContent } from '@/content/routes';
import type { Dictionary } from '@/i18n/types';
import { routeSummary } from '@/lib/page-summary';
import { buildRouteStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * Inter-city route page composition.
 *
 * Section order differs from `ServicePage` in two places, both deliberate:
 *
 * 1. `RouteFacts` sits directly under the hero. Someone searching "jasa pindah
 *    semarang jakarta" wants distance, travel time and which road before they
 *    read anything else.
 * 2. There is no packages section. Package prices are in-city prices; putting
 *    them on a 450 km page would quote the wrong numbers. The estimator is the
 *    only place a price is shown, and it asks for the destination first.
 *
 * Everything else is the same skeleton as a service page, which is the point:
 * the shared sections are the same promise on every page, and the unique parts
 * (hero, facts, intro, includes, FAQ) are what stop seven corridors from
 * competing for the same query.
 */
export function RoutePage({ dict, route }: { dict: Dictionary; route: RouteContent }) {
  const structuredData = buildRouteStructuredData(dict, route);
  const title = dict.routes.items[route.id].title;
  const estimate = routeEstimate(route.id);
  const summary = routeSummary(dict, route.summaryLead, estimate);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <EstimatorProvider dict={dict}>
        <Navbar dict={dict} />

        <main id="konten">
          <IntentHero
            dict={dict}
            crumbs={[
              { label: dict.services.breadcrumbHome, href: '/' },
              { label: dict.services.items['antar-kota'].title, href: servicePath('antar-kota') },
              { label: title },
            ]}
            hero={route.hero}
            cardLabel={title}
            estimate={estimate ? { ...estimate, ...route.estimate } : null}
            waMessage={`Halo *Geserin*, saya ingin konsultasi pindah dari Semarang ke ${route.destination}.`}
            sourceSection={`route_hero_${route.id}`}
          />

          <SummaryBlock dict={dict} text={summary} />
          <RouteFacts dict={dict} facts={route.facts} />
          <ServiceIntro intro={route.intro} />
          <ServiceIncludes included={route.included} />
          <CostEstimatorSection dict={dict} />
          <HowItWorksSection dict={dict} />
          <ReviewsSection dict={dict} />
          <FaqSection dict={dict} items={route.faq} title={route.faqTitle} />
          <RouteLinks
            dict={dict}
            ids={route.related}
            headingId="rute-lain"
            eyebrow={dict.routes.eyebrow}
            title={dict.routes.relatedHeading}
            description={dict.routes.relatedDescription}
            tone="slate"
          />
          <CoverageSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} />
      </EstimatorProvider>
    </>
  );
}
