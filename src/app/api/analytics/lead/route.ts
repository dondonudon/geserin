import { NextResponse } from 'next/server';
import { analytics, site } from '@/config/site';

/**
 * Server-side `generate_lead` relay for a claimed lead.
 *
 * The dashboard owns the lead and the click claim. Once a click-ref row is
 * claimed, `geserin-ops` calls this endpoint server-to-server with that row's
 * GA client/session identity; this route forwards the event through the
 * Measurement Protocol. The public site does not call it on the WhatsApp
 * hand-off, because an open is not a lead.
 *
 * `client_id` is read from the `_ga` cookie on the client and stored on the
 * click-ref row; `session_id` is captured from gtag when it is already known.
 * Without the session the event is attached to the client but not the paid
 * session, which is why the dashboard sends both when available.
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
