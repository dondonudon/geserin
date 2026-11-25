import { ArrowRight, Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';
import { getGoogleReviews } from '@/lib/places-reviews';

/**
 * Social proof pulled from the Google Business Profile.
 *
 * Renders nothing at all when the Places API is unavailable (no key, expired
 * key, Google down, or a listing with no text reviews yet). That is deliberate:
 * an empty "Belum ada ulasan" block is worse than no block, and a hard failure
 * here must never take the page down.
 *
 * No `aggregateRating` is emitted in JSON-LD. Marking up reviews you collect
 * about your own business is against Google's structured-data policy; these
 * reviews exist to be read, not to decorate a snippet.
 */

function formatRating(value: number, locale: Dictionary['locale']): string {
  return new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

function Stars({
  rating,
  label,
  className,
}: {
  rating: number;
  label: string;
  className?: string;
}) {
  return (
    <span role="img" aria-label={label} className={cn('inline-flex items-center gap-0.5', className)}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={cn(
            'h-4 w-4',
            index < Math.round(rating)
              ? 'fill-emerald-600 text-emerald-600'
              : 'fill-slate-200 text-slate-200',
          )}
        />
      ))}
    </span>
  );
}

function initial(name: string): string {
  return name.trim().slice(0, 1).toUpperCase() || '?';
}

export async function ReviewsSection({ dict }: { dict: Dictionary }) {
  const summary = await getGoogleReviews(dict.locale);
  if (!summary || summary.reviews.length === 0) return null;

  const copy = dict.reviews;
  const starsLabel = copy.starsAria.replace('{rating}', formatRating(summary.rating, dict.locale));

  /**
   * A real listing often has fewer text reviews than the three-column grid
   * assumes — rating-only reviews are filtered out upstream. Laying one card
   * into a three-column track leaves it stranded in the left third, so the
   * track count follows the number of cards we actually have.
   */
  const visible = summary.reviews.slice(0, 3);
  const columns =
    visible.length === 1
      ? 'max-w-2xl'
      : visible.length === 2
        ? 'max-w-4xl md:grid-cols-2'
        : 'md:grid-cols-3';

  return (
    <section
      id="ulasan"
      aria-labelledby="ulasan-title"
      className="scroll-mt-24 border-t border-slate-200/70 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="ulasan-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          className="mb-12"
        />

        <div className="mb-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row">
          <div className="flex items-center gap-4">
            <span className="text-4xl font-extrabold tracking-tight text-navy-900">
              {formatRating(summary.rating, dict.locale)}
            </span>
            <div>
              <Stars rating={summary.rating} label={starsLabel} />
              <p className="mt-1 text-sm text-slate-600">
                <strong className="font-bold text-navy-900">{summary.total}</strong>{' '}
                {copy.countSuffix}
              </p>
            </div>
          </div>

          <a
            href={summary.mapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-navy-900 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            {copy.viewAllLabel}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <ul className={cn('mx-auto grid grid-cols-1 gap-5', columns)}>
          {visible.map((review) => (
            <li
              key={review.id}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-emerald-400"
                >
                  {initial(review.author)}
                </span>
                <div className="min-w-0">
                  {review.authorUrl ? (
                    <a
                      href={review.authorUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="block truncate text-sm font-bold text-navy-900 transition-colors hover:text-emerald-700"
                    >
                      {review.author}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-bold text-navy-900">{review.author}</p>
                  )}
                  {review.relativeTime ? (
                    <p className="text-xs text-slate-500">{review.relativeTime}</p>
                  ) : null}
                </div>
              </div>

              <Stars
                rating={review.rating}
                label={copy.starsAria.replace('{rating}', String(review.rating))}
                className="mt-4"
              />

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{review.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-xs text-slate-500">
          <a
            href={summary.mapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-emerald-700"
          >
            {copy.sourceLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
