import Link from 'next/link';
import { ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import { CoverageSection } from '@/components/CoverageSection';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { ReviewsSection } from '@/components/ReviewsSection';
import { IntentHero } from '@/components/service/IntentHero';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { SummaryBlock } from '@/components/ui/SummaryBlock';
import { company } from '@/config/company';
import { PRICE_PAGE_PATH } from '@/config/pages';
import { site } from '@/config/site';
import { ABOUT_PAGE } from '@/content/about-page';
import type { Dictionary } from '@/i18n/types';
import { mapsAddressLine } from '@/lib/maps';
import { localSummary } from '@/lib/page-summary';
import { buildAboutStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * About page.
 *
 * The job is narrow: prove a legal entity exists and that it is answerable. So
 * the page leads with the PT, puts hard facts in a definition list, and names
 * what happens when something goes wrong. It also states the company's age
 * instead of implying experience it does not have — a young brand that hides
 * its age reads worse to a cautious customer than one that owns it.
 *
 * Every value in the fact list comes from `company`, `site` or the dictionary.
 * Nothing here is a number typed twice.
 */
export function AboutPage({ dict }: { dict: Dictionary }) {
  const page = ABOUT_PAGE;
  const structuredData = buildAboutStructuredData(dict, page.faq);
  const summary = localSummary(dict, page.summaryLead);

  const facts: readonly { label: string; value: string; href?: string }[] = [
    { label: page.facts.labels.brand, value: company.brand },
    { label: page.facts.labels.legalName, value: company.legalName },
    { label: page.facts.labels.founded, value: String(company.foundedYear) },
    { label: page.facts.labels.base, value: mapsAddressLine() },
    { label: page.facts.labels.hours, value: dict.footer.hours },
    { label: page.facts.labels.languages, value: 'Indonesia, English' },
    { label: page.facts.labels.services, value: page.facts.servicesValue },
    { label: page.facts.labels.model, value: page.facts.modelValue },
    { label: page.facts.labels.contact, value: site.waDisplay },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <Navbar dict={dict} />

      <main id="konten">
        <IntentHero
          dict={dict}
          crumbs={[{ label: dict.services.breadcrumbHome, href: '/' }, { label: 'Tentang' }]}
          hero={page.hero}
          cardLabel={company.legalName}
          waMessage="Halo *Geserin*, saya ingin bertanya soal layanan pindah dari PT Pindah Tanpa Drama."
          sourceSection="about_hero"
          primaryAction={{ href: PRICE_PAGE_PATH, label: 'Lihat Daftar Harga' }}
        />

        <SummaryBlock dict={dict} text={summary} />

        <section aria-labelledby="tentang-story-title" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <h2
                  id="tentang-story-title"
                  className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
                >
                  {page.story.title}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                  {page.story.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-5">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  />
                  <p className="text-sm leading-relaxed text-slate-700">
                    Klaim kerusakan diajukan ke <strong>{company.legalName}</strong>, bukan ke kru
                    perorangan. Itu perbedaan yang terasa saat ada masalah.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-navy-900">
                    <Building2 aria-hidden="true" className="h-4 w-4 text-emerald-600" />
                    {page.facts.title}
                  </h3>
                  <dl className="mt-5 space-y-3.5 text-sm">
                    {facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 font-semibold leading-relaxed text-navy-900">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="tentang-team-title"
          className="border-y border-slate-200/70 bg-slate-50 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <h2
                  id="tentang-team-title"
                  className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
                >
                  {page.team.title}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                  {page.team.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                {page.team.highlights.map((highlight) => (
                  <li
                    key={highlight.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <h3 className="text-base font-extrabold text-navy-900">{highlight.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{highlight.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="tentang-harga-title" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2
                id="tentang-harga-title"
                className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
              >
                {page.pricing.title}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                {page.pricing.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <Link
                href={PRICE_PAGE_PATH}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 transition-colors hover:text-emerald-800"
              >
                Lihat daftar harga lengkap
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <ReviewsSection dict={dict} />
        <FaqSection dict={dict} items={page.faq} title="Pertanyaan tentang perusahaan kami" />
        <ServiceLinks
          dict={dict}
          ids={dict.services.order}
          headingId="layanan-tentang"
          eyebrow={dict.services.eyebrow}
          title="Layanan yang dikerjakan PT ini"
          tone="slate"
        />
        <CoverageSection dict={dict} />
      </main>

      <Footer dict={dict} />
      <MobileStickyCtaBar dict={dict} primaryHref={PRICE_PAGE_PATH} />
    </>
  );
}
