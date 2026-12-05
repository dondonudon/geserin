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
import { ServiceIncludes } from '@/components/service/ServiceIncludes';
import { ServiceIntro } from '@/components/service/ServiceIntro';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import { areaEstimate } from '@/config/areas';
import type { AreaContent } from '@/content/areas';
import type { Dictionary } from '@/i18n/types';
import { buildAreaStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * Local area page composition.
 *
 * Same skeleton as a service page, with two differences that matter:
 * - the hero band comes from `areaEstimate()` (the area's zone), not from the
 *   service page's property range;
 * - the FAQ and prose are area-specific, and the sibling grid links the
 *   service pages rather than other areas. Five area pages are linked from the
 *   coverage section on every page, so they cannot become orphan leaves.
 */
export function AreaPage({ dict, area }: { dict: Dictionary; area: AreaContent }) {
  const band = areaEstimate(area.id);
  const estimate = band ? { ...band, ...area.estimate } : null;
  const structuredData = buildAreaStructuredData(dict, area);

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
              { label: area.title },
            ]}
            hero={area.hero}
            cardLabel={area.title}
            estimate={estimate}
            waMessage={`Halo *Geserin*, saya ingin pindah di ${area.city}. Mohon info harga dan jadwal.`}
            sourceSection={`area_hero_${area.id}`}
          />
          <SummaryBlock dict={dict} text={area.summary} />
          <ServiceIntro intro={area.intro} />
          <ServiceIncludes included={area.included} />
          <PackagesSection dict={dict} />
          <CostEstimatorSection dict={dict} />
          <DifferentiatorsSection dict={dict} />
          <HowItWorksSection dict={dict} />
          <ReviewsSection dict={dict} />
          <FaqSection dict={dict} items={area.faq} title={area.faqTitle} />
          <ServiceLinks
            dict={dict}
            ids={area.related}
            headingId={`layanan-${area.id}`}
            eyebrow={dict.services.eyebrow}
            title={dict.services.relatedHeading}
            description={dict.services.relatedDescription}
          />
          <CoverageSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} />
      </EstimatorProvider>
    </>
  );
}
