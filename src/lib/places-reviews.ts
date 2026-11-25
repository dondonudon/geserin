import { site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';

/**
 * Google reviews, fetched server-side from the Places API (New).
 *
 * Why server-side at build/revalidate time and not in the browser:
 * the API key must never reach the client, and a review list does not need to
 * be live to the second.
 *
 * Why a 7-day revalidate instead of "fetch once at build":
 * Google's Maps Platform terms allow storing Places content for at most 30
 * days. A build-time bake without a scheduled rebuild silently breaks that rule
 * the moment deploys stop. Revalidating weekly keeps us well inside the window
 * and costs roughly one Place Details call a month.
 *
 * Failure policy: every error returns `null` and the section simply does not
 * render. A missing key, an expired key or a Google outage must never break a
 * production build.
 */

const PLACES_ENDPOINT = 'https://places.googleapis.com/v1/places';

/** Only the fields the UI renders — Places bills by SKU, and `reviews` is the expensive one. */
const FIELD_MASK = [
  'displayName',
  'rating',
  'userRatingCount',
  'googleMapsUri',
  'reviews',
].join(',');

/** Under the 30-day storage ceiling with room to spare. */
const REVALIDATE_SECONDS = 60 * 60 * 24 * 7;

/** Keeps a slow API from stalling a build. */
const REQUEST_TIMEOUT_MS = 8000;

export interface CustomerReview {
  /** Stable per-review key for React. */
  id: string;
  author: string;
  /** Contributor profile page; present on almost every review. */
  authorUrl: string | null;
  rating: number;
  text: string;
  /** Already localised by Google, e.g. "2 minggu lalu". */
  relativeTime: string;
}

export interface ReviewsSummary {
  rating: number;
  total: number;
  /** Canonical Maps URL for this place, for the "see all" link. */
  mapsUri: string;
  reviews: CustomerReview[];
}

interface PlacesText {
  text?: string;
}

interface PlacesReview {
  name?: string;
  rating?: number;
  text?: PlacesText;
  originalText?: PlacesText;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
}

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesReview[];
}

function asString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

/**
 * Places returns `text` translated into the requested `languageCode` and
 * `originalText` as written. We ask for Indonesian, so both are normally
 * identical; the fallback covers a reviewer who wrote in English.
 */
function reviewText(review: PlacesReview): string | null {
  return asString(review.text?.text) ?? asString(review.originalText?.text);
}

function mapResponse(payload: PlacesResponse): ReviewsSummary | null {
  const raw = Array.isArray(payload.reviews) ? payload.reviews : [];

  // Google returns "most relevant"; we prefer recent, and ISO publish times
  // sort lexicographically.
  const sorted = [...raw].sort((a, b) =>
    (b.publishTime ?? '').localeCompare(a.publishTime ?? ''),
  );

  const reviews = sorted
    .map((review, index): CustomerReview | null => {
      const text = reviewText(review);
      const rating = typeof review.rating === 'number' ? review.rating : null;
      const author = asString(review.authorAttribution?.displayName);

      // Rating-only reviews have nothing to display; skip them rather than
      // render an empty card.
      if (!text || rating === null || !author) return null;

      return {
        id: review.name ?? `${review.publishTime ?? 'review'}-${index}`,
        author,
        authorUrl: asString(review.authorAttribution?.uri),
        rating,
        text,
        relativeTime: asString(review.relativePublishTimeDescription) ?? '',
      };
    })
    .filter((review): review is CustomerReview => review !== null);

  if (reviews.length === 0) return null;

  return {
    rating: typeof payload.rating === 'number' ? payload.rating : 0,
    total:
      typeof payload.userRatingCount === 'number' ? payload.userRatingCount : reviews.length,
    mapsUri: asString(payload.googleMapsUri) ?? site.maps.profile,
    reviews,
  };
}

export async function getGoogleReviews(
  locale: Dictionary['locale'],
): Promise<ReviewsSummary | null> {
  const apiKey = process.env.GOOGLE_PLACES_KEY?.trim();
  if (!apiKey) return null;

  /**
   * `languageCode` is the page locale on purpose: Google translates review text
   * and returns `relativePublishTimeDescription` in that language. Asking for
   * Indonesian on `/en` would print "5 hari lalu" under an English heading.
   * Each locale is a separate cache entry, so this costs one extra call a week.
   */
  const url = `${PLACES_ENDPOINT}/${encodeURIComponent(site.maps.placeId)}?languageCode=${locale}&regionCode=ID`;

  try {
    const response = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
        Accept: 'application/json',
      },
      next: { revalidate: REVALIDATE_SECONDS, tags: ['google-reviews'] },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) return null;

    return mapResponse((await response.json()) as PlacesResponse);
  } catch {
    return null;
  }
}
