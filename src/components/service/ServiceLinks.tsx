import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { servicePath } from '@/config/services';
import type { Dictionary, ServiceId } from '@/i18n/types';

interface ServiceLinksProps {
  dict: Dictionary;
  ids: readonly ServiceId[];
  headingId: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** `slate` for the homepage band, `white` when it follows a grey section. */
  tone?: 'slate' | 'white';
}

/**
 * The internal-link grid. Used twice:
 * - homepage, linking to all six intent pages (this is what gives them crawl
 *   depth and keyword-bearing anchor text);
 * - intent pages, linking to three siblings so no page is a dead end.
 *
 * Anchor text is the page's own title, never "selengkapnya" — Google reads the
 * anchor, not the card.
 */
export function ServiceLinks({
  dict,
  ids,
  headingId,
  eyebrow,
  title,
  description,
  tone = 'white',
}: ServiceLinksProps) {
  return (
    <section
      id={headingId}
      aria-labelledby={`${headingId}-title`}
      className={
        tone === 'slate'
          ? 'scroll-mt-24 border-y border-slate-200/70 bg-slate-50 py-20 lg:py-24'
          : 'scroll-mt-24 bg-white py-20 lg:py-24'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {eyebrow ? (
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
              {eyebrow}
            </span>
          ) : null}
          <h2
            id={`${headingId}-title`}
            className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-base leading-relaxed text-slate-600">{description}</p>
          ) : null}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ids.map((id) => {
            const item = dict.services.items[id];

            return (
              <li key={id}>
                <Link
                  href={servicePath(id)}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div>
                    <h3 className="text-lg font-extrabold text-navy-900 transition-colors group-hover:text-emerald-700">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                    {item.ctaLabel}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
