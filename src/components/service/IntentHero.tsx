import { ArrowRight, Calculator, CheckCircle2, MessageCircle, Wallet } from 'lucide-react';
import Link from 'next/link';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import type { HeroBlock } from '@/content/types';
import type { Dictionary } from '@/i18n/types';
import { formatIDRRangeDisplay } from '@/lib/formatters';

/**
 * Hero for the programmatic landing pages (`/jasa-pindah-*` and
 * `/jasa-pindah-semarang-*`).
 *
 * Kept separate from `HeroSection` because the two have different jobs: the
 * homepage sells the brand, these pages have to prove they answer *this* query.
 * Hence the exact-match `<h1>`, the on-page breadcrumb, and a price range in
 * the first screen — the three things someone searching "jasa pindah …" wants
 * before they scroll.
 *
 * The page-specific parts (crumb trail, copy, price band, WhatsApp message) are
 * props so a service page and a route page share one layout and cannot drift.
 */
export interface HeroCrumb {
  label: string;
  /** Omitted on the last crumb — that is the current page. */
  href?: string;
}

interface IntentHeroProps {
  dict: Dictionary;
  /** Ancestors plus the current page. The last entry has no `href`. */
  crumbs: readonly HeroCrumb[];
  hero: HeroBlock;
  /** Small label above the proof list — the page's own title. */
  cardLabel: string;
  /**
   * Price band shown under the CTAs.
   *
   * - a value → the band card;
   * - `null` → this page has no public band, so the same slot asks for a quote
   *   using `dict.estimator.quote*` instead;
   * - omitted → no card at all (pages that sell company, not a route).
   *
   * Half-bands are not a thing: a page either has both ends or neither.
   */
  estimate?:
    | {
        min: number;
        max: number;
        label: string;
        note: string;
      }
    | null;
  /**
   * Overrides the generic quote card copy when `estimate` is `null`. Packing is
   * priced by volume, not by destination, so "penawaran sesuai tujuan" would
   * be the wrong sentence on that page.
   */
  quoteCopy?: {
    label: string;
    range: string;
    note: string;
  };
  waMessage: string;
  /** Analytics source, e.g. `service_hero_rumah` or `route_hero_jakarta`. */
  sourceSection: string;
  /**
   * Overrides the primary CTA. The default jumps to `#simulasi`, which only
   * exists on pages that render the estimator — a page without one must not
   * link to a dead anchor.
   */
  primaryAction?: { href: string; label: string };
}

export function IntentHero({
  dict,
  crumbs,
  hero,
  cardLabel,
  estimate,
  quoteCopy,
  waMessage,
  sourceSection,
  primaryAction,
}: IntentHeroProps) {
  const primary = primaryAction ?? { href: '#simulasi', label: dict.cta.calculate };

  // One card, three states: a published band, a quote request, or nothing.
  const priceCard =
    estimate === null
      ? {
          label: quoteCopy?.label ?? dict.estimator.quoteLabel,
          value: quoteCopy?.range ?? dict.estimator.quoteRange,
          note: quoteCopy?.note ?? dict.estimator.quoteNote,
        }
      : estimate
        ? {
            label: estimate.label,
            value: formatIDRRangeDisplay(estimate.min, estimate.max),
            note: estimate.note,
          }
        : null;

  return (
    <section
      id="atas"
      aria-labelledby="service-hero-title"
      className="relative isolate overflow-hidden border-b border-slate-200/70 bg-slate-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-slate [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[380px] rounded-full bg-emerald-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-20 lg:pt-12">
        <nav aria-label={dict.services.breadcrumbLabel} className="mb-7">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            {crumbs.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-slate-400">
                    /
                  </span>
                ) : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="rounded transition-colors hover:text-emerald-700">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-navy-900">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-900 shadow-xs sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1
              id="service-hero-title"
              className="text-[2.15rem] font-extrabold leading-[1.15] tracking-tight text-navy-900 [hyphens:auto] [word-spacing:0.04em] sm:text-[2.6rem] lg:text-[2.55rem] xl:text-[2.8rem]"
            >
              {hero.h1}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.lead}
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <a
                href={primary.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-navy-900 px-7 py-4 text-base font-bold text-white shadow-lg shadow-navy-900/15 transition-colors hover:bg-navy-800"
              >
                <Calculator aria-hidden="true" className="h-5 w-5 text-emerald-400" />
                <span>{primary.label}</span>
              </a>

              <WhatsAppButton
                sourceSection={sourceSection}
                message={waMessage}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-700 px-7 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-800"
              >
                <MessageCircle aria-hidden="true" className="h-5 w-5" />
                <span>{dict.cta.survey}</span>
              </WhatsAppButton>
            </div>

            {priceCard ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-4">
                <Wallet aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {priceCard.label}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold text-navy-900">{priceCard.value}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{priceCard.note}</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-navy-900"
              />

              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {cardLabel}
              </p>

              <ul className="mt-4 space-y-3.5">
                {hero.bullets.map((bullet) => (
                  <li
                    key={bullet.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-navy-900">{bullet.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{bullet.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href="#area-layanan"
                className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 transition-colors hover:text-emerald-800"
              >
                {dict.nav.coverage}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
