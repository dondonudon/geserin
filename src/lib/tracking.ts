/**
 * Conversion & attribution engine.
 *
 * The important rule in this file: a WhatsApp click must never be allowed to
 * outrun its analytics beacons. Mobile in-app browsers (Instagram / Facebook
 * WebView, iOS Safari) suspend JavaScript the moment `wa.me` hands over to the
 * native app, so the redirect is always delayed until the Google Ads
 * `event_callback` fires *or* a guaranteed 300 ms timeout elapses.
 */

import { analytics, site } from '@/config/site';
import {
	isUsableContact,
	normalizeLeadPhone,
	sendLeadToDashboard,
	type LeadContact,
	type LeadContext,
} from '@/lib/lead-intake';

export const ATTRIBUTION_KEY = 'geserin_attribution';

const TRACKING_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
  // Google's auto-tagging companions. They identify the campaign behind a click
  // that gclid alone does not name, and they are what the click-ref record keeps
  // so an operator can resolve a chat back to the campaign. The dashboard drops
  // keys it does not know when building the lead blob, so this is additive.
  'gad_campaignid',
  'gad_source',
  'gbraid',
  'wbraid',
] as const;

type TrackingKey = (typeof TRACKING_KEYS)[number];

export type Attribution = Partial<Record<TrackingKey | 'ai_source', string>>;

/**
 * Referrers that mean "an answer engine sent this visitor".
 *
 * This matters more than it looks: the site's AEO work (answer-first
 * summaries, tables, FAQ) is invisible in every conventional report. Search
 * Console does not show it, and GA4 files it under "referral". Naming the
 * sources here (a) tags the WhatsApp message so the operator sees `[Ref: AI |
 * chatgpt]` in the chat, and (b) emits an event you can chart.
 *
 * Google's own AI surfaces are deliberately absent: AI Overviews arrive as
 * ordinary organic google.com traffic with no referrer to distinguish them, so
 * a `gemini.google.com` entry would only ever catch the chat product.
 */
const AI_REFERRERS: Readonly<Record<string, string>> = {
  'chatgpt.com': 'chatgpt',
  'chat.openai.com': 'chatgpt',
  'perplexity.ai': 'perplexity',
  'www.perplexity.ai': 'perplexity',
  'copilot.microsoft.com': 'copilot',
  'claude.ai': 'claude',
  'you.com': 'you',
  'www.phind.com': 'phind',
};

/** Which answer engine referred this session, if any. */
export function detectAiReferrer(): string | null {
  if (!isBrowser() || !document.referrer) return null;

  try {
    const host = new URL(document.referrer).hostname.toLowerCase();

    const direct = AI_REFERRERS[host];
    if (direct) return direct;

    // Any subdomain of a known engine (e.g. `chat.perplexity.ai`).
    const parent = Object.keys(AI_REFERRERS).find(
      (domain) => host === domain || host.endsWith(`.${domain}`),
    );
    return (parent && AI_REFERRERS[parent]) || null;
  } catch {
    return null;
  }
}

export interface WhatsAppConversionOptions {
  /** Where the click happened, e.g. `hero_cta` or `cost_estimator_cta`. */
  sourceSection: string;
  /** Estimated lead value in IDR, forwarded to Meta & Google for value bidding. */
  estimatedValue?: number;
  /** Pre-filled message body. The attribution tag is appended automatically. */
  message: string;
  /**
   * Optional contact captured alongside the message (currently only on the
   * estimator). When present and valid, the lead is persisted to the dashboard
   * in addition to the WhatsApp hand-off.
   */
  contact?: LeadContact;
  /** Estimator snapshot forwarded with the persisted lead. */
  leadContext?: LeadContext;
  /** Active page locale; recorded so the operator knows which copy the lead saw. */
  locale?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

/* ------------------------------------------------------------------------- */
/* Attribution persistence                                                    */
/* ------------------------------------------------------------------------- */

/**
 * Captures `utm_*`, `gclid` and `fbclid` from the landing URL and persists them
 * for the rest of the session, so a user who lands on an ad, scrolls, and
 * converts later is still attributed to the correct campaign.
 */
export function initAttribution(): void {
  if (!isBrowser()) return;

  /*
   * Read the GA4 session id before the visitor can convert.
   *
   * gtag.js loads after hydration, so the mount-time read usually finds a stub.
   * The pointer-down listener catches the case that matters: by the time a thumb
   * lands on a CTA, gtag is there, and the read is cached for the click handler
   * that follows in the same gesture. Capture phase, once, passive — it cannot
   * delay the tap it is listening to.
   */
  primeGaSessionId();
  window.addEventListener('pointerdown', () => primeGaSessionId(), {
    once: true,
    capture: true,
    passive: true,
  });

  try {
    const params = new URLSearchParams(window.location.search);
    const captured: Attribution = {};

    for (const key of TRACKING_KEYS) {
      const value = params.get(key);
      if (value) captured[key] = value;
    }

    const stored = getAttribution();
    const aiSource = detectAiReferrer();
    const next: Attribution = { ...stored, ...captured };

    if (aiSource) {
      next.ai_source = aiSource;
      // Fire once per session, not once per page view.
      if (!stored.ai_source) {
        /*
         * No `page_path` here: GA4 reserves that name and gtag drops it silently
         * (verified on the wire — the collect request carries `ep.ai_source` and
         * no page parameter). Every event already carries `page_location`, so the
         * landing page is attributable without us sending it.
         */
        gtag('event', 'ai_referral', { ai_source: aiSource });
      }
    }

    if (Object.keys(next).length > 0) {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
    }
  } catch {
    // sessionStorage can be blocked (private mode, cookie banners). Attribution
    // is a nice-to-have; never let it break the page.
  }

  /*
   * Store the click behind this session while the visitor is still on the page.
   *
   * Printing a token in a message is only safe if the row it points at already
   * exists, so this happens on arrival rather than at the CTA: if the CTA-time
   * request is lost, the customer still carries a resolvable code. A session with
   * no paid signal is skipped — organic traffic needs no token.
   */
  recordClickRef(getAttribution());
}

export function getAttribution(): Attribution {
  if (!isBrowser()) return {};

  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? (parsed as Attribution) : {};
  } catch {
    return {};
  }
}

/**
 * Produces the short tag appended to every WhatsApp message:
 * `[Ref: G-8FQ2XK9]` for a paid click, `[Ref: META | ig-retarget]`,
 * `[Ref: ORGANIC]`.
 */
export function getAttributionTag(): string {
  const data = getAttribution();
  const source = data.utm_source?.toLowerCase() ?? '';
  const campaign = data.utm_campaign ? ` | ${data.utm_campaign}` : '';

  if (data.gclid || source.includes('google')) {
    // The token is the resolvable form; `GADS | campaign` remains the fallback
    // for a session whose token could not be created (storage blocked).
    const clickRef = readClickRef();
    if (clickRef) return `[Ref: ${clickRef.token}]`;
    return `[Ref: GADS${campaign}]`;
  }

  if (data.fbclid || ['facebook', 'instagram', 'meta', 'ig', 'fb'].includes(source)) {
    return `[Ref: META${campaign}]`;
  }

  // An answer engine referral outranks a generic utm_source: it is the one
  // signal that tells the operator the AEO work produced this conversation.
  if (data.ai_source) {
    return `[Ref: AI | ${data.ai_source}]`;
  }

  if (source) {
    return `[Ref: ${source.toUpperCase()}]`;
  }

  return '[Ref: ORGANIC]';
}

/* ------------------------------------------------------------------------- */
/* Low-level event helpers                                                    */
/* ------------------------------------------------------------------------- */

/** Queue-safe gtag wrapper: works before gtag.js has finished loading. */
function gtag(...args: unknown[]): void {
  if (!isBrowser()) return;
  if (typeof window.gtag === 'function') {
    window.gtag(...args);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

function fbq(...args: unknown[]): void {
  if (!isBrowser() || typeof window.fbq !== 'function') return;
  window.fbq(...args);
}

/**
 * GA4 client id, from `_ga=GA1.2.1234567890.1699999999` → `1234567890.1699999999`.
 *
 * Sent with the server-side lead event so it is attributed to the same visitor
 * whose page views gtag already delivered. Falls back to a stored random id when
 * the cookie is missing (consent mode, blocked storage), which is still better
 * than an event without an identity.
 */
function getGaClientId(): string {
  const fromCookie = document.cookie.match(/_ga=GA\d\.\d\.(\d+\.\d+)/)?.[1];
  if (fromCookie) return fromCookie;

  const key = 'geserin_ga_client_id';
  const generated = `${Math.floor(Math.random() * 1e10)}.${Math.floor(Date.now() / 1000)}`;
  try {
    const stored = window.localStorage.getItem(key);
    if (stored) return stored;
    window.localStorage.setItem(key, generated);
  } catch {
    // Storage can be blocked; the generated id still lets the event be counted.
  }
  return generated;
}

/**
 * GA4 session id, cached for the life of the page.
 *
 * The Measurement Protocol attaches an event to a *client* by `client_id`, but a
 * session only by `session_id`. Without it, `generate_lead` lands in GA4's
 * "Unassigned" channel: the conversion counts, yet no campaign, landing page or
 * query owns it — which is exactly the question a paid-traffic report has to
 * answer. Ads still credits the click through the gclid, so the money is right
 * and the funnel is not.
 *
 * `gtag('get', …)` invokes its callback synchronously once gtag.js has loaded
 * and never at all before that, so this is read opportunistically: primed during
 * init and on the first pointer down (both reliably after the script), and
 * simply absent from the payload if neither has happened yet. A missing session
 * id must never delay or block the lead fetch — the 300 ms WhatsApp hand-off is
 * the constraint this whole file is built around.
 */
let cachedSessionId: string | null = null;

function normalizeSessionId(value: unknown): string | null {
  if (typeof value === 'number' && Number.isFinite(value)) return String(Math.trunc(value));
  if (typeof value === 'string' && /^\d{1,20}$/.test(value)) return value;
  return null;
}

function primeGaSessionId(): void {
  if (!isBrowser()) return;
  if (cachedSessionId) return;
  if (!analytics.gaMeasurementId) return;
  if (typeof window.gtag !== 'function') return;

  try {
    window.gtag('get', analytics.gaMeasurementId, 'session_id', (value: unknown) => {
      const id = normalizeSessionId(value);
      if (id) cachedSessionId = id;
    });
  } catch {
    // gtag can be a stub before gtag.js loads; nothing to do.
  }
}

/** Session id if it is already known. Never waits for it. */
function getGaSessionId(): string | null {
  primeGaSessionId();
  return cachedSessionId;
}

/* ------------------------------------------------------------------------- */
/* Click ref                                                                  */
/* ------------------------------------------------------------------------- */

/**
 * The short token printed in every paid WhatsApp message.
 *
 * `[Ref: GADS]` says "an ad", which is all the operator can act on today: the
 * campaign, the ad group and the landing page are gone the moment the visitor
 * leaves the page, so a lead typed in from WhatsApp can never be joined to the
 * click that produced it. This token is that join: seven characters from an
 * unambiguous alphabet, stored against the click by the dashboard
 * (`click_refs`), short enough to survive a customer editing the message.
 *
 * Created on arrival, printed on the CTA, and re-sent with the phone number when
 * the estimator captured one — so a deleted token can still be recovered by
 * number. Fire-and-forget in every case: attribution must never delay the
 * WhatsApp hand-off.
 */
const CLICK_REF_KEY = 'geserin_click_ref';
const CLICK_REF_ALPHABET = '23456789ABCDEFGHJKMNPQRSTVWXYZ';
const CLICK_REF_LENGTH = 7;

interface ClickRefContext {
  /** Canonical form, e.g. `G-8FQ2XK9`. */
  token: string;
  /** True once a touch has been posted for this token. */
  sent: boolean;
}

function readClickRef(): ClickRefContext | null {
  try {
    const raw = window.sessionStorage.getItem(CLICK_REF_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ClickRefContext>;
    if (typeof parsed.token !== 'string' || !/^G-[0-9A-HJKMNP-TV-Z]{7}$/.test(parsed.token)) {
      return null;
    }
    return { token: parsed.token, sent: parsed.sent === true };
  } catch {
    return null;
  }
}

/** The token this session printed, if any. Used to claim the click from the lead. */
export function getClickRefToken(): string | null {
  return readClickRef()?.token ?? null;
}

function writeClickRef(context: ClickRefContext): void {
  try {
    window.sessionStorage.setItem(CLICK_REF_KEY, JSON.stringify(context));
  } catch {
    // Storage blocked: the tag falls back to `[Ref: GADS]` and nothing breaks.
  }
}

function randomClickRefToken(): string {
  const bytes = new Uint8Array(CLICK_REF_LENGTH);
  crypto.getRandomValues(bytes);
  let body = '';
  for (const byte of bytes) body += CLICK_REF_ALPHABET[byte % CLICK_REF_ALPHABET.length];
  return `G-${body}`;
}

/**
 * True when the session arrived from a click we can identify.
 *
 * `gbraid` / `wbraid` are the iOS and privacy-preserving equivalents of gclid;
 * requiring one of the four keeps the click table from filling with organic
 * visits, where "no lead yet" is expected rather than interesting.
 */
function isPaidSession(attribution: Attribution): boolean {
  return Boolean(
    attribution.gclid ||
      attribution.gbraid ||
      attribution.wbraid ||
      attribution.gad_campaignid,
  );
}

function ensureClickRef(attribution: Attribution): ClickRefContext | null {
  if (!isBrowser() || !site.dashboardUrl) return null;

  const existing = readClickRef();
  if (existing) return existing;
  if (!isPaidSession(attribution)) return null;

  const created: ClickRefContext = { token: randomClickRefToken(), sent: false };
  writeClickRef(created);
  return created;
}

/** POST the click to the dashboard. Never awaited, never allowed to throw. */
function sendClickRefTouch(
  attribution: Attribution,
  context: ClickRefContext,
  extra: { phone?: string; sourceSection?: string } = {},
): void {
  if (!site.dashboardUrl) return;

  try {
    void fetch(`${site.dashboardUrl}/api/leads/touch`, {
      method: 'POST',
      keepalive: true,
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        token: context.token,
        gclid: attribution.gclid,
        gbraid: attribution.gbraid,
        wbraid: attribution.wbraid,
        gadCampaignId: attribution.gad_campaignid,
        gadSource: attribution.gad_source,
        utmSource: attribution.utm_source,
        utmMedium: attribution.utm_medium,
        utmCampaign: attribution.utm_campaign,
        utmContent: attribution.utm_content,
        utmTerm: attribution.utm_term,
        landingPage: window.location.href,
        sessionId: getGaSessionId(),
        clientId: getGaClientId(),
        phone: extra.phone,
        sourceSection: extra.sourceSection,
      }),
    }).catch(() => {
      // A lost touch costs the join, never the lead.
    });
  } catch {
    // JSON.stringify / fetch can throw on exotic browsers — ignore.
  }
}

/**
 * Record the click for this session, once on arrival and again on the CTA.
 *
 * The second call carries the phone number and the CTA that was pressed, and
 * upserts the same row, so it enriches rather than replaces.
 */
export function recordClickRef(
  attribution: Attribution = getAttribution(),
  sourceSection?: string,
  phone?: string,
): void {
  if (!isBrowser()) return;

  const context = ensureClickRef(attribution);
  if (!context) return;

  // Once per page load is enough for the arrival record; the CTA call always
  // goes out because it carries the phone number and the section that fired.
  const isConversion = Boolean(sourceSection || phone);
  if (context.sent && !isConversion) return;

  sendClickRefTouch(attribution, context, { phone, sourceSection });
  if (!context.sent) writeClickRef({ ...context, sent: true });
}

/**
 * Attach the tag to the first line of the message instead of after a blank line
 * at the end. Customers delete the trailing block; the opening line reads like a
 * greeting reference and survives the edit more often.
 *
 * Pure, so the placement can be tested without a browser.
 */
export function withRefTag(message: string, tag: string): string {
  const [first, ...rest] = message.split('\n');

  if (!first || !first.trim()) {
    return rest.length > 0 ? [tag, ...rest].join('\n') : `${message}\n\n${tag}`;
  }

  return [`${first.trimEnd()} ${tag}`, ...rest].join('\n');
}

/**
 * Records the lead server-side.
 *
 * `gtag('event', 'generate_lead', …)` never reaches Google on this site: gtag
 * batches for seconds while the click navigates to WhatsApp in 300 ms, so the
 * batch dies with the page (measured — after a real click, no collect request is
 * ever issued). `/api/analytics/lead` forwards the event through the Measurement
 * Protocol instead, which has no page to lose.
 */
function sendServerLeadEvent(sourceSection: string, estimatedValue: number): void {
  if (!isBrowser()) return;

  try {
    void fetch('/api/analytics/lead', {
      method: 'POST',
      // Survives the hand-off; `text/plain` keeps it a simple request with no
      // preflight eating into the ~300 ms the page has before the app switch.
      keepalive: true,
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        clientId: getGaClientId(),
        sessionId: getGaSessionId(),
        eventLabel: sourceSection,
        value: estimatedValue,
        aiSource: getAttribution().ai_source ?? null,
      }),
    }).catch(() => {
      // Analytics must never be the reason a lead fails.
    });
  } catch {
    // JSON.stringify / fetch can throw on exotic browsers — ignore.
  }
}

/** Micro-conversion, e.g. the first time someone changes the estimator. */
export function trackMicroConversion(eventName: string, details: Record<string, unknown> = {}): void {
  fbq('trackCustom', eventName, details);
  gtag('event', eventName, details);
}

/* ------------------------------------------------------------------------- */
/* WhatsApp dispatcher                                                        */
/* ------------------------------------------------------------------------- */

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;
}

let isRedirecting = false;

/**
 * Persist the lead to the dashboard before the WhatsApp hand-off. No-ops unless
 * the dashboard is configured and the visitor actually left a usable contact —
 * the estimator's contact fields are optional, so most conversions still only
 * produce a WhatsApp message.
 */
function persistLead({
  sourceSection,
  contact,
  leadContext,
  locale,
}: Pick<WhatsAppConversionOptions, 'sourceSection' | 'contact' | 'leadContext' | 'locale'>): void {
  if (!site.dashboardUrl || !contact || !isUsableContact(contact)) return;

  const phone = normalizeLeadPhone(contact.phone);
  if (!phone) return;

  sendLeadToDashboard(
    {
      ...leadContext,
      name: contact.name.trim(),
      phone,
      sourceSection,
      locale: locale ?? 'id',
    },
    getAttribution(),
    { clickRef: getClickRefToken() },
  );
}

/**
 * Fires every configured lead signal, then hands the user to WhatsApp.
 * Never use a raw `<a href="https://wa.me/...">` on a primary CTA.
 */
export function handleWhatsAppConversion({
  sourceSection,
  estimatedValue = 0,
  message,
  contact,
  leadContext,
  locale,
}: WhatsAppConversionOptions): void {
  if (!isBrowser() || isRedirecting) return;
  isRedirecting = true;

  // The click record is enriched with the phone number before the hand-off: when
  // the customer strips the tag, "which click was this?" is answerable by number.
  recordClickRef(getAttribution(), sourceSection, contact?.phone);

  const finalMessage = withRefTag(message, getAttributionTag());
  const whatsappUrl = buildWhatsAppUrl(finalMessage);

  // 0. Persist the lead while we still control the JS thread. `keepalive` lets
  //    the request outlive the navigation (see lib/lead-intake.ts).
  persistLead({ sourceSection, contact, leadContext, locale });

  let hasNavigated = false;

  const executeRedirect = () => {
    if (hasNavigated) return;
    hasNavigated = true;
    isRedirecting = false;

    // Same-tab navigation is the only handoff that survives every mobile
    // in-app browser: `window.open` after an async delay is popup-blocked, and
    // with `noopener` it returns null even when a tab did open.
    window.location.href = whatsappUrl;
  };

  // 1. Meta Pixel — Lead with dynamic value for value-based bidding.
  fbq('track', 'Lead', {
    content_name: sourceSection,
    value: estimatedValue,
    currency: 'IDR',
  });

  // 2. GA4 lead event, sent by our own server.
  //
  // Deliberately not `gtag(...)`: the browser loses it on every click (see
  // `sendServerLeadEvent`). `event_label` carries the section and GA4's own
  // `page_location` carries the page.
  sendServerLeadEvent(sourceSection, estimatedValue);

  // 3. Google Ads conversion with callback-driven redirect.
  if (analytics.googleAdsSendTo) {
    gtag('event', 'conversion', {
      send_to: analytics.googleAdsSendTo,
      value: estimatedValue,
      currency: 'IDR',
      event_callback: executeRedirect,
    });
  }

  // 4. Guaranteed fallback: beacons have ~300 ms before the app switch.
  window.setTimeout(executeRedirect, 300);
}
