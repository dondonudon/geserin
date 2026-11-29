import { CheckCircle2, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { CoverageSection } from '@/components/CoverageSection';
import { CostEstimatorSection } from '@/components/estimator/CostEstimatorSection';
import { EstimatorProvider } from '@/components/estimator/EstimatorProvider';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { ReviewsSection } from '@/components/ReviewsSection';
import { IntentHero } from '@/components/service/IntentHero';
import { ServiceIncludes } from '@/components/service/ServiceIncludes';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { PROPERTY_PRICING, PROPERTY_ORDER, ROUTE_ORDER as ZONE_ORDER } from '@/config/pricing';
import { ROUTE_ORDER as CORRIDOR_ORDER, routePath } from '@/config/routes';
import { PRICE_PAGE } from '@/content/pricing-page';
import type { Dictionary } from '@/i18n/types';
import { formatIDRRange } from '@/lib/formatters';
import { localSummary } from '@/lib/page-summary';
import { fillPriceTokens } from '@/lib/price-tokens';
import { buildPriceStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * Price reference page.
 *
 * The point is legibility for a scanner and a machine: one real `<table>`, one
 * row per property type, one column per zone. Prose about pricing is what every
 * competitor already has; a table is the thing a featured snippet or an answer
 * engine can lift intact.
 *
 * The table is generated from `PROPERTY_PRICING`, so it cannot drift from the
 * estimator. FAQ answers carry `{kos}`-style tokens filled at render time for
 * the same reason — and that filled array feeds both the accordion and the
 * `FAQPage` JSON-LD, so the markup cannot advertise a price the page hides.
 */
export function PricePage({ dict }: { dict: Dictionary }) {
  const page = PRICE_PAGE;
  const faq = page.faq.map((entry) => ({ ...entry, answer: fillPriceTokens(entry.answer) }));
  const structuredData = buildPriceStructuredData(dict, faq);
  const summary = localSummary(dict, page.summaryLead);
  // Hero band: cheapest published in-city move → dearest one.
  const heroFloor = PROPERTY_PRICING.kos.baseRanges.dalam_kota;
  const heroCeiling = PROPERTY_PRICING.rumah2.baseRanges.dalam_kota;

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
            crumbs={[{ label: dict.services.breadcrumbHome, href: '/' }, { label: 'Harga' }]}
            hero={page.hero}
            cardLabel="Daftar Harga"
            estimate={
              heroFloor && heroCeiling
                ? {
                    min: heroFloor[0],
                    max: heroCeiling[1],
                    label: 'Kisaran harga dalam kota Semarang',
                    note: 'Dari pindahan kos sampai rumah keluarga penuh. Antar kota memakai tarif zona sendiri — lihat tabel di bawah.',
                  }
                : null
            }
            waMessage="Halo *Geserin*, saya ingin minta penawaran harga pindah di Semarang."
            sourceSection="price_hero"
          />

          <SummaryBlock dict={dict} text={summary} />

          <section aria-labelledby="daftar-harga-title" className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2
                  id="daftar-harga-title"
                  className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
                >
                  {page.table.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {page.table.description}
                </p>
              </div>

              <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Kisaran harga jasa pindah Geserin menurut jenis properti dan zona jarak, dalam
                    Rupiah, berlaku 2026.
                  </caption>
                  <thead>
                    <tr className="bg-navy-900 text-white">
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider"
                      >
                        Jenis properti
                      </th>
                      {ZONE_ORDER.map((zone) => (
                        <th
                          key={zone}
                          scope="col"
                          className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider"
                        >
                          {dict.estimator.routes[zone].label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PROPERTY_ORDER.map((property) => (
                      <tr key={property} className="border-t border-slate-200 even:bg-slate-50/70">
                        <th scope="row" className="px-5 py-4 font-bold text-navy-900">
                          {dict.estimator.properties[property].label}
                          <span className="mt-0.5 block text-xs font-medium text-slate-500">
                            {dict.estimator.properties[property].subtitle}
                          </span>
                        </th>
                        {ZONE_ORDER.map((zone) => {
                          const band = PROPERTY_PRICING[property].baseRanges[zone];
                          return (
                            <td key={zone} className="px-5 py-4 font-semibold text-slate-700">
                              {band ? (
                                formatIDRRange(band[0], band[1])
                              ) : (
                                <span className="block text-xs font-medium text-slate-500">
                                  {dict.estimator.quoteCell}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 max-w-3xl text-xs leading-relaxed text-slate-500">
                {page.table.note}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppButton
                  sourceSection="price_table_cta"
                  message="Halo *Geserin*, saya ingin minta penawaran tertulis untuk pindahan saya."
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  <span>{dict.cta.survey}</span>
                </WhatsAppButton>
                <a
                  href="#simulasi"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-900 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
                >
                  {dict.cta.calculate}
                </a>
              </div>

              <nav aria-label={dict.routes.eyebrow} className="mt-10 border-t border-slate-200 pt-6">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {dict.routes.footerHeading}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {CORRIDOR_ORDER.map((id) => (
                    <li key={id}>
                      <Link
                        href={routePath(id)}
                        className="font-semibold text-emerald-700 underline-offset-2 hover:underline"
                      >
                        {dict.routes.items[id].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <section
            aria-labelledby="faktor-harga-title"
            className="border-y border-slate-200/70 bg-slate-50 py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2
                  id="faktor-harga-title"
                  className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
                >
                  {page.factors.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {page.factors.description}
                </p>
              </div>

              <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {page.factors.items.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                    <CheckCircle2 aria-hidden="true" className="mb-3 h-6 w-6 text-emerald-500" />
                    <h3 className="text-base font-extrabold text-navy-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <ServiceIncludes included={page.included} />
          <CostEstimatorSection dict={dict} />
          <ReviewsSection dict={dict} />
          <FaqSection dict={dict} items={faq} title="Pertanyaan seputar harga pindah" />
          <ServiceLinks
            dict={dict}
            ids={dict.services.order}
            headingId="layanan-harga"
            eyebrow={dict.services.eyebrow}
            title="Pilih layanan, lalu lihat rincian harganya"
            description="Setiap jenis pindahan punya cakupan kerja berbeda. Halaman layanan menjelaskan apa saja yang dikerjakan pada rentang harga di atas."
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
