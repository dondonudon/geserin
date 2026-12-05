import { CostEstimatorSection } from '@/components/estimator/CostEstimatorSection';
import { EstimatorProvider } from '@/components/estimator/EstimatorProvider';
import { CoverageSection } from '@/components/CoverageSection';
import { DifferentiatorsSection } from '@/components/DifferentiatorsSection';
import { EnExpatBand } from '@/components/EnExpatBand';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { PackagesSection } from '@/components/PackagesSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { RouteLinks } from '@/components/service/RouteLinks';
import { ROUTE_ORDER } from '@/config/routes';
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import type { Dictionary } from '@/i18n/types';
import { localSummary } from '@/lib/page-summary';
import { buildHomeStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * The landing page body, shared by `/` (Indonesian) and `/en` (English).
 * Both routes are statically prerendered; only the dictionary differs.
 */
export function LandingPage({ dict }: { dict: Dictionary }) {
  const structuredData = buildHomeStructuredData(dict);
  const summary = localSummary(dict, dict.summary.homeLead);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <EstimatorProvider dict={dict}>
        <Navbar dict={dict} />

        <main id="konten">
          <HeroSection dict={dict} />
          <SummaryBlock dict={dict} text={summary} />
          {/* Only the English homepage needs a route to the expat page. */}
          {dict.locale === 'en' ? <EnExpatBand /> : null}
          <ServiceLinks
            dict={dict}
            ids={dict.services.order}
            headingId="layanan"
            eyebrow={dict.services.eyebrow}
            title={dict.services.title}
            description={dict.services.description}
            tone="slate"
          />
          {dict.locale === 'id' ? (
            <RouteLinks
              dict={dict}
              ids={ROUTE_ORDER}
              headingId="rute-antar-kota"
              eyebrow={dict.routes.eyebrow}
              title={dict.routes.title}
              description={dict.routes.description}
            />
          ) : null}
          <DifferentiatorsSection dict={dict} />
          <PackagesSection dict={dict} />
          <CostEstimatorSection dict={dict} />
          <HowItWorksSection dict={dict} />
          <ReviewsSection dict={dict} />
          <CoverageSection dict={dict} />
          <FaqSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} />
      </EstimatorProvider>
    </>
  );
}
