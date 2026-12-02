/**
 * Lead hand-off to the Geserin dashboard (geserin-ops).
 *
 * The landing page is fully static — there is no server and no database here.
 * When a visitor asks for a quote we forward the estimator snapshot to
 * `dashboard.geserin.com/api/leads/intake`, which creates the customer and the
 * lead so the operator can follow up even if the WhatsApp message is never
 * sent.
 *
 * Two hard rules inherited from `tracking.ts`:
 *  - The WhatsApp hand-off must never wait for this. Persisting the lead is
 *    fire-and-forget; a failure costs a CRM row, never the lead.
 *  - The request must be a CORS "simple request" (`text/plain`) so it needs no
 *    preflight. A preflight would burn the ~300 ms budget the page has before
 *    the mobile in-app browser suspends JavaScript.
 */

import { site } from '@/config/site';

export interface LeadContact {
  name: string;
  phone: string;
}

export interface LeadSnapshot {
  name: string;
  /** Already normalised to `08…` form by `normalizeLeadPhone`. */
  phone: string;
  service?: string;
  route?: string;
  destination?: string;
  /** `YYYY-MM-DD`. */
  moveDate?: string;
  estimateMin?: number;
  estimateMax?: number;
  sourceSection: string;
  locale: string;
}

export type LeadContext = Omit<LeadSnapshot, 'name' | 'phone' | 'sourceSection' | 'locale'>;

export type LeadAttribution = Partial<
  Record<'utm_source' | 'utm_medium' | 'utm_campaign' | 'utm_content' | 'utm_term' | 'gclid' | 'fbclid', string>
>;

const SESSION_KEY = 'geserin_lead_session';

/**
 * Normalise an Indonesian mobile number to `08…`, or return null when the input
 * cannot be a mobile number. Mirrors `normalizePhoneDigits` in the dashboard so
 * the same visitor is matched to the same customer on both sides.
 */
export function normalizeLeadPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return null;

  const withLeadingZero = digits.startsWith('62') && digits.length > 4
    ? `0${digits.slice(2)}`
    : digits.startsWith('8') && digits.length >= 9
      ? `0${digits}`
      : digits;

  // Mobile only: 08 + 7–12 digits. Landlines are not reachable on WhatsApp.
  return /^08\d{7,12}$/.test(withLeadingZero) ? withLeadingZero : null;
}

/** True only when both fields are filled and the number is usable. */
export function isUsableContact(contact: LeadContact): boolean {
  return contact.name.trim().length >= 2 && normalizeLeadPhone(contact.phone) !== null;
}

/**
 * Stable per-tab id so a visitor who clicks the CTA twice is de-duplicated by
 * the dashboard instead of creating two customers.
 */
export function getLeadSessionId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    // sessionStorage can be blocked (private mode). Losing de-duplication is
    // acceptable; losing the lead is not.
    return null;
  }
}

/** Build the JSON body for the intake endpoint. Kept pure for tests. */
export function buildLeadPayload(
  snapshot: LeadSnapshot,
  attribution: LeadAttribution,
  extras: { sessionId?: string | null; pageUrl?: string | null; clickRef?: string | null } = {},
): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    name: snapshot.name.trim(),
    phone: snapshot.phone,
    service: snapshot.service,
    route: snapshot.route,
    destination: snapshot.destination,
    moveDate: snapshot.moveDate,
    estimateMin: snapshot.estimateMin,
    estimateMax: snapshot.estimateMax,
    sourceSection: snapshot.sourceSection,
    locale: snapshot.locale,
    sessionId: extras.sessionId ?? null,
    pageUrl: extras.pageUrl ?? null,
    clickRef: extras.clickRef ?? null,
    utm: attribution,
  };

  // Drop null/undefined so the dashboard validator sees absence, not "null".
  for (const key of Object.keys(payload)) {
    if (payload[key] === null || payload[key] === undefined) delete payload[key];
  }

  return payload;
}

/**
 * POST the lead to the dashboard. Fire-and-forget by design: callers must not
 * await it, and it never throws.
 */
export function sendLeadToDashboard(
  snapshot: LeadSnapshot,
  attribution: LeadAttribution,
  extras: { clickRef?: string | null } = {},
): void {
  if (typeof window === 'undefined') return;

  try {
    const payload = buildLeadPayload(snapshot, attribution, {
      sessionId: getLeadSessionId(),
      pageUrl: window.location.href,
      clickRef: extras.clickRef ?? null,
    });

    void fetch(`${site.dashboardUrl}/api/leads/intake`, {
      method: 'POST',
      mode: 'cors',
      // `keepalive` lets the request finish after the page hands over to
      // WhatsApp; `text/plain` keeps it a simple request with no preflight.
      keepalive: true,
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Never surface a CRM failure to the visitor.
    });
  } catch {
    // JSON.stringify or fetch can throw on exotic browsers — ignore.
  }
}
