import type { Dictionary } from '@/i18n/types';

/**
 * Four-cell route summary directly under the hero.
 *
 * Distance, travel time, road and truck are the questions every inter-city
 * caller asks in that order. Putting them in a labelled strip means the visitor
 * gets an answer without reading three paragraphs, and the heading is
 * screen-reader-only because the values speak for themselves.
 */
export function RouteFacts({
  dict,
  facts,
}: {
  dict: Dictionary;
  facts: readonly { label: string; value: string }[];
}) {
  return (
    <section aria-labelledby="route-facts-title" className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="route-facts-title" className="sr-only">
          {dict.routes.factsHeading}
        </h2>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-white p-5">
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {fact.label}
              </dt>
              <dd className="mt-1 text-base font-extrabold text-navy-900">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
