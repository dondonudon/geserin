import { CoverageSection } from '@/components/CoverageSection';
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
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import { EN_MOVERS_PATH } from '@/config/pages';
import { PROPERTY_PRICING } from '@/config/pricing';
import { EN_MOVERS } from '@/content/en/movers';
import type { Dictionary } from '@/i18n/types';
import { localSummary } from '@/lib/page-summary';
import { fillPriceTokens } from '@/lib/price-tokens';
import { buildEnMoversStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * English landing page for expatriate and foreign-owned-office moves.
 *
 * Same skeleton as a service page — the promises are the same — but the copy
 * answers the expat version of the question: lease dates, lift bookings,
 * deposits, and an invoice the employer will accept.
 *
 * Prices come from the same matrix as every Indonesian page, so a foreign
 * visitor cannot be quoted a different band than a local one.
 */
export function EnMoversPage({ dict }: { dict: Dictionary }) {
  const page = EN_MOVERS;
  const faq = page.faq.map((entry) => ({ ...entry, answer: fillPriceTokens(entry.answer) }));
  const structuredData = buildEnMoversStructuredData(dict, page, faq);
  const summary = localSummary(dict, page.summaryLead);
  // In-city floor (room) → in-city ceiling (family home), same cells as the ID page.
  const floor = PROPERTY_PRICING.kos.baseRanges.dalam_kota;
  const ceiling = PROPERTY_PRICING.rumah2.baseRanges.dalam_kota;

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
            crumbs={[{ label: dict.services.breadcrumbHome, href: '/en' }, { label: 'Movers in Semarang' }]}
            hero={page.hero}
            cardLabel="Movers in Semarang"
            estimate={
              floor && ceiling
                ? {
                    min: floor[0],
                    max: ceiling[1],
                    label: page.estimate.label,
                    note: page.estimate.note,
                  }
                : null
            }
            waMessage="Hello *Geserin*, I would like a quote for moving in Semarang."
            sourceSection="en_hero"
          />

          <SummaryBlock dict={dict} text={summary} />
          <ServiceIntro intro={page.intro} />
          <ServiceIncludes included={page.included} />
          <PackagesSection dict={dict} />
          <CostEstimatorSection dict={dict} />
          <HowItWorksSection dict={dict} />
          <ReviewsSection dict={dict} />
          <FaqSection dict={dict} items={faq} title="Questions expats ask before booking" />
          {/*
            No service-link grid here, deliberately. Every sibling detail page
            is written in Indonesian, so a grid of them would be six links that
            all end in copy the reader cannot use. This page is the English
            detail page; the breadcrumb and the footer are the way back.
          */}
          <CoverageSection dict={dict} />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} />
      </EstimatorProvider>
    </>
  );
}
