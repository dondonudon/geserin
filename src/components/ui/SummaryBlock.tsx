import { Info } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';

/**
 * Answer-first summary that sits directly under the hero.
 *
 * Deliberately plain: one paragraph, no heading hierarchy games, no accordion.
 * Answer engines (Google AI Overviews, ChatGPT, Perplexity) lift self-contained
 * sentences with concrete numbers, and content hidden behind interaction is
 * frequently missed, so this is visible text on first load.
 *
 * It is also the only place on the page that states who the business is, what
 * it costs and where it operates in one breath — which is exactly the unit
 * someone quoting the page needs.
 */
export function SummaryBlock({ dict, text }: { dict: Dictionary; text: string }) {
  return (
    <section aria-labelledby="ringkasan-title" className="bg-white pt-8 pb-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3.5 rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-5">
          <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div className="min-w-0">
            <h2
              id="ringkasan-title"
              className="text-xs font-extrabold uppercase tracking-widest text-emerald-700"
            >
              {dict.summary.label}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-[0.95rem]">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
