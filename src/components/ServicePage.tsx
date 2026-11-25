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
import { ServiceHero } from '@/components/service/ServiceHero';
import { ServiceIncludes } from '@/components/service/ServiceIncludes';
import { ServiceIntro } from '@/components/service/ServiceIntro';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import type { ServiceContent } from '@/content/services';
import type { Dictionary } from '@/i18n/types';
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
 * 7. sibling links — so every page is a crawl path to the other five
 * 8. coverage — districts and inter-city routes, reused
 *
 * The shared sections carry the site's boilerplate, which is intentional: they
 * are the same promise on every page. The unique parts (hero, intro, includes,
 * FAQ) are what stop six pages from competing for the same query.
 */
export function ServicePage({ dict, service }: { dict: Dictionary; service: ServiceContent }) {
  const structuredData = buildServiceStructuredData(dict, service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <EstimatorProvider dict={dict}>
        <Navbar dict={dict} />

        <main id="konten">
          <ServiceHero dict={dict} service={service} />
          <ServiceIntro service={service} />
          <ServiceIncludes service={service} />
          <PackagesSection dict={dict} />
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
          <CoverageSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} />
      </EstimatorProvider>
    </>
  );
}
