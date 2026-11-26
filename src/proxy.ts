import { NextResponse, type NextRequest } from 'next/server';
import { mapsReviewUrl } from '@/lib/maps';

/**
 * `/review` has two audiences that want opposite things.
 *
 * - A person who scanned the handover card or tapped the link in WhatsApp wants
 *   Google's review form, now. Intermediate taps lose them, so they get the 302.
 * - WhatsApp / Telegram / Slack want a document with Open Graph tags to build
 *   the link preview. A 302 has no body, so following it previews *Google*, which
 *   is why the link used to arrive as a bare URL.
 *
 * So the preview crawlers are let through to `app/(id)/review/page.tsx`, and
 * every real browser is redirected straight to Google. This is the same split
 * every link shortener makes, and it cannot be cloaking: the page is
 * `noindex, nofollow` and exists only to carry metadata (plus a manual button
 * as a fallback for a browser we failed to recognise).
 */
export default function proxy(request: NextRequest) {
  if (isLinkPreview(request.headers.get('user-agent'))) {
    return NextResponse.next();
  }

  const response = NextResponse.redirect(mapsReviewUrl(), 302);
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

/**
 * Every mainstream browser sends `Mozilla/…`, so "no Mozilla" is a good enough
 * crawler signal for the long tail (curl, Go, Python, Telegram, WhatsApp). The
 * named list covers the previewers that *do* impersonate a browser, the worst
 * of which is Discord.
 */
const BROWSER = /mozilla\/|opera\/|chrome\/|safari\//i;
const NAMED_PREVIEWER =
  /whatsapp|facebookexternalhit|telegram|slack|discord|twitter|linkedin|pinterest|embedly|iframely|skype|vkshare|outlook|googlebot|bingbot|yandex|baiduspider|duckduck|applebot|curl|wget|python|go-http|axios|node-fetch|headless|lighthouse/i;

function isLinkPreview(userAgent: string | null): boolean {
  if (!userAgent) return true;
  return NAMED_PREVIEWER.test(userAgent) || !BROWSER.test(userAgent);
}

/** Only `/review` pays for the extra hop. */
export const config = { matcher: '/review' };
