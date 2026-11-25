'use client';

import Link from 'next/link';
import { Briefcase, Building2, CheckCircle2, Home, type LucideIcon } from 'lucide-react';
import { useEstimator } from '@/components/estimator/EstimatorProvider';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { PropertyType } from '@/config/pricing';
import type { Dictionary, PackageId } from '@/i18n/types';
import { PRICE_PAGE_PATH } from '@/config/pages';
import { cn } from '@/lib/cn';
import { fillPriceTokens } from '@/lib/price-tokens';

const PACKAGE_META: Record<
  PackageId,
  { preset: PropertyType; icon: LucideIcon; featured?: boolean }
> = {
  kos: { preset: 'kos', icon: Building2 },
  rumah2: { preset: 'rumah2', icon: Home, featured: true },
  kantor: { preset: 'kantor', icon: Briefcase },
};

export function PackagesSection({ dict }: { dict: Dictionary }) {
  const { selectPackage } = useEstimator();
  const copy = dict.packages;

  return (
    <section
      id="paket"
      aria-labelledby="paket-title"
      className="scroll-mt-24 border-y border-slate-200/70 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="paket-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          className="mb-14"
        />

        <ul className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {copy.order.map((id) => {
            const meta = PACKAGE_META[id];
            const item = copy.items[id];
            const Icon = meta.icon;
            const featured = meta.featured === true;

            return (
              <li
                key={id}
                className={cn(
                  'relative flex flex-col justify-between rounded-3xl p-8 transition-shadow',
                  featured
                    ? 'border-2 border-emerald-500 bg-navy-900 text-white shadow-2xl shadow-navy-900/20'
                    : 'border border-slate-200 bg-white shadow-xs hover:shadow-xl',
                )}
              >
                {featured ? (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm">
                    {copy.featuredBadge}
                  </span>
                ) : null}

                <div>
                  <div
                    className={cn(
                      'mb-4 inline-flex items-center gap-2 rounded-lg px-3 py-1 text-xs font-bold',
                      featured ? 'bg-navy-800 text-emerald-400' : 'bg-slate-100 text-navy-900',
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className={cn('h-3.5 w-3.5', featured ? '' : 'text-emerald-700')}
                    />
                    <span>{item.eyebrow}</span>
                  </div>

                  <h3
                    className={cn(
                      'text-2xl font-extrabold',
                      featured ? 'text-white' : 'text-navy-900',
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className={cn('mt-2 text-sm', featured ? 'text-slate-300' : 'text-slate-500')}>
                    {item.description}
                  </p>

                  <div
                    className={cn(
                      'my-6 border-y py-4',
                      featured ? 'border-navy-800' : 'border-slate-100',
                    )}
                  >
                    <span
                      className={cn(
                        'block text-xs',
                        featured ? 'text-slate-400' : 'text-slate-500',
                      )}
                    >
                      {item.priceLabel}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span
                        className={cn(
                          'text-3xl font-extrabold tracking-tight',
                          featured ? 'text-white' : 'text-navy-900',
                        )}
                      >
                        {fillPriceTokens(item.price, dict.locale)}
                      </span>
                      <span
                        className={cn('text-xs', featured ? 'text-slate-400' : 'text-slate-500')}
                      >
                        {item.priceNote}
                      </span>
                    </div>
                  </div>

                  <ul
                    className={cn(
                      'space-y-3.5 text-sm',
                      featured ? 'text-slate-200' : 'text-slate-700',
                    )}
                  >
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 h-4 w-4 shrink-0',
                            featured ? 'text-emerald-400' : 'text-emerald-500',
                          )}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => selectPackage(meta.preset)}
                    className={cn(
                      'w-full cursor-pointer rounded-xl px-5 py-3.5 text-sm font-bold transition-colors',
                      featured
                        ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-800'
                        : 'border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white',
                    )}
                  >
                    {item.cta}
                  </button>
                  <p
                    className={cn(
                      'mt-2 text-center text-[11px]',
                      featured ? 'text-slate-400' : 'text-slate-500',
                    )}
                  >
                    {copy.footnote}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/*
          A contextual route to the price reference page. It was previously
          reachable only from the footer, which is where links go to be ignored.
        */}
        <p className="mt-10 text-center text-sm text-slate-600">
          {copy.priceLink}{' '}
          <Link
            href={PRICE_PAGE_PATH}
            className="font-bold text-emerald-700 underline-offset-2 transition-colors hover:underline"
          >
            {dict.services.priceLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}
