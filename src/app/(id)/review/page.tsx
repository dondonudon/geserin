import type { Metadata } from 'next';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { mapsReviewUrl } from '@/lib/maps';

/**
 * `/review` — the HTML side of the short link.
 *
 * Why this page exists: a 302 has no body, so a link preview crawler that
 * follows it lands on Google and reports a Google link. WhatsApp, Telegram and
 * Slack all read Open Graph tags from the URL itself, so the short link has to
 * answer with a document that carries them.
 *
 * Humans never see this page in the normal case: `src/proxy.ts` redirects them
 * straight to Google's review form before rendering, which keeps the original
 * one-tap behaviour. What is left here is the card for any visitor whose
 * browser the proxy did not recognise, and the metadata for the crawlers.
 */
const dict = getDictionary('id');

export const metadata: Metadata = {
  /**
   * `absolute` bypasses the root layout's `%s | Geserin` template — the brand is
   * already in the title, and link previews have very little room.
   */
  title: { absolute: dict.review.metaTitle },
  description: dict.review.metaDescription,
  alternates: { canonical: '/review' },
  /** Drop the homepage keyword list inherited from the root layout. */
  keywords: [],
  /**
   * Still a utility URL: it must not compete with the pages that actually sell.
   * Crawlers read the Open Graph tags either way — `noindex` only keeps it out
   * of search results.
   */
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: dict.ogLocale,
    url: '/review',
    siteName: site.name,
    title: dict.review.metaTitle,
    description: dict.review.metaDescription,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: dict.review.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.review.metaTitle,
    description: dict.review.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function ReviewPage() {
  return (
    <main
      id="konten"
      className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-16 text-center"
    >
      <Link href="/" className="rounded-lg" aria-label={`Geserin — ${dict.a11y.backToHome}`}>
        <BrandLogo priority />
      </Link>

      <span className="mt-10 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
        {dict.review.eyebrow}
      </span>
      <h1 className="mt-2 max-w-lg text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        {dict.review.title}
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">
        {dict.review.description}
      </p>

      {/* A plain anchor, not a router link: the destination is off-site. */}
      <a
        href={mapsReviewUrl()}
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
      >
        <Star aria-hidden="true" className="h-4 w-4" />
        <span>{dict.review.cta}</span>
      </a>
      <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">{dict.review.note}</p>

      <Link
        href="/"
        className="mt-8 text-sm font-semibold text-slate-500 underline underline-offset-4 transition-colors hover:text-navy-900"
      >
        {dict.a11y.backToHome}
      </Link>
    </main>
  );
}
