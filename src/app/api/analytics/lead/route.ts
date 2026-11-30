import { NextResponse } from 'next/server';
import { analytics, site } from '@/config/site';

/**
 * Server-side `generate_lead` for GA4.
 *
 * The event cannot be sent from the browser. Measured on the live site: gtag
 * batches, the WhatsApp hand-off navigates ~300 ms later, and the batch dies
 * with the page. `event_callback` is no help — it fires ~12 ms after the call,
 * long before any `/g/collect` request is issued, and after a real click no hit
 * ever leaves. Every other CTA event would be a guess; this one is the business.
 *
 * So it goes through the Measurement Protocol, where nothing can navigate away.
 * Two side benefits: it works when an ad blocker kills gtag.js (the visitor still
 * reaches WhatsApp), and it cannot be lost to a slow phone.
 *
 * `client_id` is read from the `_ga` cookie on the client so the lead is
 * attributed to the same visitor as the page views already collected.
 * `session_id` is read the same way, via `gtag('get', …)`: without it the event
 * is attached to the client but to no session, which lands every lead in GA4's
 * "Unassigned" channel and makes the paid funnel unreadable above the click.
 *
 * The measurement ID is public — it is in every page's HTML. The `api_secret` is
 * not, and must stay server-side: never prefix it with NEXT_PUBLIC_.
 */

export const runtime = 'nodejs';

const MP_ENDPOINT = 'https://www.google-analytics.com/mp/collect';

interface LeadEventBody {
  clientId?: unknown;
  sessionId?: unknown;
  eventLabel?: unknown;
  value?: unknown;
  aiSource?: unknown;
}

/** GA4 requires a numeric client id of the form `1234567890.1699999999`. */
function readClientId(value: unknown): string | null {
  return typeof value === 'string' && /^\d{1,20}\.\d{1,20}$/.test(value) ? value : null;
}

/**
 * GA4 session id — a plain integer, as delivered by `gtag('get', …, 'session_id')`.
 *
 * Optional: a visitor can convert before gtag.js has loaded, and a lead without a
 * session is still a lead. Sending a malformed value is worse than sending none,
 * because MP would then attach the event to a session that does not exist.
 */
function readSessionId(value: unknown): string | null {
  return typeof value === 'string' && /^\d{1,20}$/.test(value) ? value : null;
}

export async function POST(request: Request) {
  const measurementId = analytics.gaMeasurementId;
  const apiSecret = process.env.GA4_API_SECRET;

  // Not configured yet: accept and drop. The lead itself is never at risk here —
  // this endpoint only records that one happened.
  if (!measurementId || !apiSecret) {
    return new NextResponse(null, { status: 204 });
  }

  // Same-origin only. The secret is not exposed by this route, but an open
  // endpoint would let anyone inflate the lead count.
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(site.url).host) {
        return new NextResponse(null, { status: 403 });
      }
    } catch {
      return new NextResponse(null, { status: 403 });
    }
  }

  let body: LeadEventBody;
  try {
    body = JSON.parse(await request.text()) as LeadEventBody;
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  const clientId = readClientId(body.clientId);
  if (!clientId) return new NextResponse(null, { status: 204 });

  const sessionId = readSessionId(body.sessionId);

  const eventLabel =
    typeof body.eventLabel === 'string' && body.eventLabel ? body.eventLabel.slice(0, 64) : 'unknown';
  const value =
    typeof body.value === 'number' && Number.isFinite(body.value) && body.value >= 0 ? body.value : 0;
  const aiSource =
    typeof body.aiSource === 'string' && body.aiSource ? body.aiSource.slice(0, 32) : null;

  const payload = {
    client_id: clientId,
    events: [
      {
        name: 'generate_lead',
        params: {
          event_category: 'WhatsApp_Lead',
          event_label: eventLabel,
          ...(aiSource ? { ai_source: aiSource } : {}),
          ...(sessionId ? { session_id: sessionId } : {}),
          value,
          currency: 'IDR',
          // Required for Measurement Protocol events to appear in reports rather
          // than being discarded as non-engaged.
          engagement_time_msec: 1,
        },
      },
    ],
  };

  try {
    await fetch(
      `${MP_ENDPOINT}?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      },
    );
  } catch {
    // Analytics must never be the reason a lead fails.
  }

  return new NextResponse(null, { status: 204 });
}
