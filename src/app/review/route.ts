import { mapsReviewUrl } from '@/lib/maps';

/**
 * `/review` — the single short link every review ask points at.
 *
 * Why a redirect instead of a page with a button:
 * the audience arrives by scanning a QR code on a handover card, usually while
 * standing in a hallway with boxes around them. Every intermediate tap loses
 * people, so this goes straight to Google's review form.
 *
 * Why 302 and not a permanent redirect: the short link (`geserin.com/review`)
 * is permanent, but the Google destination is not ours to promise. If Google
 * changes the form URL we want to repoint it without browsers having cached
 * the old target for a year.
 *
 * `noindex` because a redirecting utility URL has no business in the index, and
 * `no-store` so a scanner always reaches the current destination.
 */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: mapsReviewUrl(),
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
