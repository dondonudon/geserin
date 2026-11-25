import { CheckCircle2 } from 'lucide-react';
import type { IntroBlock } from '@/content/types';

/**
 * Two-column orientation block: prose on the left (what this service is and
 * who it fits), four scannable proof points on the right. The prose carries
 * the long-tail wording — neighbourhoods, room counts, price bands — so the
 * page has substance a crawler can read, not just a hero and a form.
 *
 * Takes the block itself rather than a whole page object, so service pages and
 * route pages render the identical layout from their own copy.
 */
export function ServiceIntro({ intro }: { intro: IntroBlock }) {
  return (
    <section aria-labelledby="service-intro-title" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2
              id="service-intro-title"
              className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
            >
              {intro.title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {intro.highlights.map((highlight) => (
              <li
                key={highlight.title}
                className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6 transition hover:border-emerald-500/60 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
              >
                <CheckCircle2 aria-hidden="true" className="mb-3 h-6 w-6 text-emerald-500" />
                <h3 className="text-base font-extrabold text-navy-900">{highlight.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{highlight.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
