import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { EN_MOVERS_PATH } from '@/config/pages';
import { EN_MOVERS } from '@/content/en/movers';

/**
 * English-homepage teaser for the expat page.
 *
 * `/en` is a translation of the Indonesian homepage, and every detail link it
 * renders points at an Indonesian page. For a visitor who cannot read
 * Indonesian that is a dead end, which is the gap this band closes: one
 * prominent route to the page written for them.
 *
 * Rendered only on `/en` — the Indonesian homepage has its own six service
 * pages and needs no redirect to an English one.
 */
export function EnExpatBand() {
  const { entry } = EN_MOVERS;

  return (
    <section aria-labelledby="en-expat-title" className="bg-white pb-4 pt-16 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                {entry.eyebrow}
              </p>
              <h2
                id="en-expat-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
              >
                {entry.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{entry.body}</p>
            </div>

            <Link
              href={EN_MOVERS_PATH}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
            >
              {entry.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-emerald-400" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
