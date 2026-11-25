import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

/**
 * Shared internal-link grid.
 *
 * Used by four callers: the homepage (all six service pages), each service page
 * (three siblings), the inter-city hub (all six routes) and each route page
 * (three sibling routes). The layout is identical, only the cards differ, so
 * the markup lives here once.
 *
 * Anchor text is always the destination page's own title, never "selengkapnya"
 * — Google reads the anchor, not the card. That is why the caller supplies
 * `title` rather than a generic label.
 */
export interface LinkCard {
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
}

interface LinkGridProps {
  cards: readonly LinkCard[];
  headingId: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** `slate` for a band between grey sections, `white` when it follows one. */
  tone?: 'slate' | 'white';
}

export function LinkGrid({
  cards,
  headingId,
  eyebrow,
  title,
  description,
  tone = 'white',
}: LinkGridProps) {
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
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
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
          {cards.map((card) => (
            <li key={card.href}>
              <Link
                href={card.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-navy-900 transition-colors group-hover:text-emerald-700">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  {card.ctaLabel}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
