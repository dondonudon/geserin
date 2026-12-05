import Link from 'next/link';
import { EstimatorProvider } from '@/components/estimator/EstimatorProvider';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { LinkGrid } from '@/components/service/LinkGrid';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { GUIDE_HUB_PATH, guidePath } from '@/config/guides';
import { PRICE_PAGE_PATH } from '@/config/pages';
import { GUIDE_CHROME, GUIDE_CONTENT, type GuideContent } from '@/content/guides';
import type { Dictionary } from '@/i18n/types';
import { buildGuideStructuredData, serializeJsonLd } from '@/lib/structured-data';

/**
 * Editorial guide page.
 *
 * Deliberately not an `IntentHero`: a guide has no price band to prove and no
 * estimator to jump to. It leads with the title, the reading metadata, and the
 * first section, then hands the reader to the service pages at the bottom.
 */
export function GuidePage({ dict, guide }: { dict: Dictionary; guide: GuideContent }) {
  const structuredData = buildGuideStructuredData(dict, guide);
  const relatedCards = guide.relatedGuides.map((id) => {
    const related = GUIDE_CONTENT[id];

    return {
      href: guidePath(id),
      title: related.title,
      description: related.meta.description,
      ctaLabel: GUIDE_CHROME.readCta,
    };
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <EstimatorProvider dict={dict}>
        <Navbar dict={dict} />

        <main id="konten" className="bg-white">
          <article>
            <header className="border-b border-slate-200 bg-slate-50">
              <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-500">
                  <Link href="/" className="rounded transition-colors hover:text-emerald-700">
                    {dict.services.breadcrumbHome}
                  </Link>
                  <span aria-hidden="true" className="px-2">
                    /
                  </span>
                  <Link
                    href={GUIDE_HUB_PATH}
                    className="rounded transition-colors hover:text-emerald-700"
                  >
                    {GUIDE_CHROME.hubLabel}
                  </Link>
                  <span aria-hidden="true" className="px-2">
                    /
                  </span>
                  <span className="text-slate-700">{guide.title}</span>
                </nav>

                <p className="mt-8 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  {GUIDE_CHROME.eyebrow}
                </p>
                <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                  {guide.title}
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">{guide.description}</p>
                <p className="mt-6 text-xs font-semibold text-slate-500">
                  {GUIDE_CHROME.updatedLabel} {guide.updated} · {guide.readingTime}
                </p>
              </div>
            </header>

            <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
              {guide.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-navy-900 first:mt-0">
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 text-base leading-relaxed text-slate-700"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
          </article>

          <FaqSection dict={dict} items={guide.faq} title={guide.faqTitle} />
          <LinkGrid
            cards={relatedCards}
            headingId={`panduan-terkait-${guide.id}`}
            eyebrow={GUIDE_CHROME.eyebrow}
            title={GUIDE_CHROME.relatedHeading}
            description={GUIDE_CHROME.relatedDescription}
            tone="slate"
          />
          <ServiceLinks
            dict={dict}
            ids={guide.relatedServices}
            headingId={`layanan-terkait-${guide.id}`}
            eyebrow={dict.services.eyebrow}
            title={dict.services.relatedHeading}
            description={dict.services.relatedDescription}
          />
        </main>

        <Footer dict={dict} />
        <MobileStickyCtaBar dict={dict} primaryHref={PRICE_PAGE_PATH} />
      </EstimatorProvider>
    </>
  );
}
