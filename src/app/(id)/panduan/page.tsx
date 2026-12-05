import type { Metadata } from 'next';
import { EstimatorProvider } from '@/components/estimator/EstimatorProvider';
import { Footer } from '@/components/Footer';
import { MobileStickyCtaBar } from '@/components/MobileStickyCtaBar';
import { Navbar } from '@/components/Navbar';
import { LinkGrid } from '@/components/service/LinkGrid';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import { GUIDE_HUB_META, GUIDE_CHROME, GUIDE_CONTENT } from '@/content/guides';
import { GUIDE_ORDER, guidePath } from '@/config/guides';
import { PRICE_PAGE_PATH } from '@/config/pages';
import { getDictionary } from '@/i18n';
import { buildGuideHubMetadata } from '@/lib/service-metadata';

const dict = getDictionary('id');

export const metadata: Metadata = buildGuideHubMetadata(GUIDE_HUB_META);

export default function PanduanPage() {
  const cards = GUIDE_ORDER.map((id) => {
    const guide = GUIDE_CONTENT[id];

    return {
      href: guidePath(id),
      title: guide.title,
      description: guide.meta.description,
      ctaLabel: GUIDE_CHROME.readCta,
    };
  });

  return (
    <EstimatorProvider dict={dict}>
      <Navbar dict={dict} />

      <main id="konten" className="bg-white">
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              {GUIDE_CHROME.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-5xl">
              {GUIDE_CHROME.hubTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              {GUIDE_CHROME.hubDescription}
            </p>
          </div>
        </section>

        <LinkGrid
          cards={cards}
          headingId="panduan"
          eyebrow={GUIDE_CHROME.eyebrow}
          title="Semua panduan"
          description="Pilih panduan yang paling dekat dengan pekerjaan yang sedang Anda siapkan."
        />
        <ServiceLinks
          dict={dict}
          ids={dict.services.order}
          headingId="layanan"
          eyebrow={dict.services.eyebrow}
          title={dict.services.title}
          description={dict.services.description}
          tone="slate"
        />
      </main>

      <Footer dict={dict} />
      <MobileStickyCtaBar dict={dict} primaryHref={PRICE_PAGE_PATH} />
    </EstimatorProvider>
  );
}
