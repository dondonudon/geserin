import { CoverageSection } from '@/components/CoverageSection';
import { DifferentiatorsSection } from '@/components/DifferentiatorsSection';
import { CostEstimatorSection } from '@/components/estimator/CostEstimatorSection';
import { EstimatorProvider } from '@/components/estimator/EstimatorProvider';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { PackagesSection } from '@/components/PackagesSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { IntentHero } from '@/components/service/IntentHero';
import { RouteLinks } from '@/components/service/RouteLinks';
import { ServiceIncludes } from '@/components/service/ServiceIncludes';
import { ServiceIntro } from '@/components/service/ServiceIntro';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import { serviceEstimate } from '@/config/services';
import type { ServiceContent } from '@/content/services';
import type { Dictionary } from '@/i18n/types';
import { localSummary } from '@/lib/page-summary';
import { buildServiceStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * Intent-page composition.
 *
 * Section order is deliberate:
 * 1. hero — exact-match H1 + price range above the fold
 * 2. intro — the long-tail prose (neighbourhoods, room counts, price bands)
 * 3. includes — the scope list a customer can tick off
 * 4. packages + estimator — the conversion engine, reused from the homepage
 * 5. differentiators + process — trust, reused
 * 6. page-specific FAQ — mirrors the `FAQPage` JSON-LD exactly
 * 7. sibling links — so every page is a crawl path to the other six
 * 8. route links — only on the inter-city hub, which is the sole path to the
 *    six corridor pages
 * 9. coverage — districts and inter-city routes, reused
 *
 * The shared sections carry the site's boilerplate, which is intentional: they
 * are the same promise on every page. The unique parts (hero, intro, includes,
 * FAQ) are what stop seven pages from competing for the same query.
 */
export function ServicePage({ dict, service }: { dict: Dictionary; service: ServiceContent }) {
  const structuredData = buildServiceStructuredData(dict, service);
  const title = dict.services.items[service.id].title;
  const summary = service.summaryOverride ?? localSummary(dict, service.summaryLead);
  const estimate = serviceEstimate(service.id);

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
            crumbs={[{ label: dict.services.breadcrumbHome, href: '/' }, { label: title }]}
            hero={service.hero}
            cardLabel={title}
            estimate={estimate ? { ...estimate, ...service.estimate } : null}
            quoteCopy={
              service.id === 'packing'
                ? {
                    label: 'Biaya packing',
                    range: 'Dihitung dari volume barang',
                    note: 'Kirim daftar atau foto barang lewat WhatsApp; kami beri perkiraan volume dan penawaran sebelum kru datang.',
                  }
                : undefined
            }
            waMessage={`Halo *Geserin*, saya ingin konsultasi ${service.serviceType.toLowerCase()} di Semarang.`}
            sourceSection={`service_hero_${service.id}`}
          />
          <SummaryBlock dict={dict} text={summary} />
          <ServiceIntro intro={service.intro} />
          <ServiceIncludes included={service.included} />
          {service.showPackages === false ? null : <PackagesSection dict={dict} />}
          <CostEstimatorSection dict={dict} />
          <DifferentiatorsSection dict={dict} />
          <HowItWorksSection dict={dict} />
          <ReviewsSection dict={dict} />
          <FaqSection dict={dict} items={service.faq} title={service.faqTitle} />
          <ServiceLinks
            dict={dict}
            ids={service.related}
            headingId="layanan-lain"
            title={dict.services.relatedHeading}
            description={dict.services.relatedDescription}
            tone="slate"
          />
          {service.routeLinks ? (
            <RouteLinks
              dict={dict}
              ids={service.routeLinks}
              headingId="rute-antar-kota"
              eyebrow={dict.routes.eyebrow}
              title={dict.routes.title}
              description={dict.routes.description}
              tone="white"
            />
          ) : null}
          <CoverageSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} />
      </EstimatorProvider>
    </>
  );
}
