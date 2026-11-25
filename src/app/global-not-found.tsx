import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { RootDocument } from '@/components/RootDocument';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { DEFAULT_LOCALE, getDictionary } from '@/i18n';

/**
 * Global 404.
 *
 * With two root layouts (`/` and `/en`) Next needs a document-level not-found:
 * an unmatched URL has no locale, so it falls back to the default one. The
 * English link is offered explicitly instead of guessing from the URL.
 */
const dict = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: dict.notFound.title,
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument dict={dict}>
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-16 text-center">
        <Link
          href="/"
          className="rounded-lg"
          aria-label={`Geserin — ${dict.a11y.backToHome}`}
        >
          <BrandLogo priority />
        </Link>

        <span className="mt-10 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
          Error 404
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          {dict.notFound.title}
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">
          {dict.notFound.description}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 text-emerald-400" />
            <span>Kembali ke Beranda</span>
          </Link>

          <WhatsAppButton
            sourceSection="not_found_cta"
            message={dict.wa.notFound}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span>{dict.cta.chat}</span>
          </WhatsAppButton>
        </div>

        <Link
          href="/en"
          hrefLang="en"
          lang="en"
          className="mt-6 text-sm font-semibold text-slate-500 underline underline-offset-4 transition-colors hover:text-navy-900"
        >
          View this site in English
        </Link>
      </main>
    </RootDocument>
  );
}
