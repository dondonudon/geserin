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
] as const;

type TrackingKey = (typeof TRACKING_KEYS)[number];

export type Attribution = Partial<Record<TrackingKey, string>>;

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

  try {
    const params = new URLSearchParams(window.location.search);
    const captured: Attribution = {};

    for (const key of TRACKING_KEYS) {
      const value = params.get(key);
      if (value) captured[key] = value;
    }

    if (Object.keys(captured).length > 0) {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(captured));
    }
  } catch {
    // sessionStorage can be blocked (private mode, cookie banners). Attribution
    // is a nice-to-have; never let it break the page.
  }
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
 * `[Ref: GADS | search-brand]`, `[Ref: META | ig-retarget]`, `[Ref: ORGANIC]`.
 */
export function getAttributionTag(): string {
  const data = getAttribution();
  const source = data.utm_source?.toLowerCase() ?? '';
  const campaign = data.utm_campaign ? ` | ${data.utm_campaign}` : '';

  if (data.gclid || source.includes('google')) {
    return `[Ref: GADS${campaign}]`;
  }

  if (data.fbclid || ['facebook', 'instagram', 'meta', 'ig', 'fb'].includes(source)) {
    return `[Ref: META${campaign}]`;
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

  const finalMessage = `${message}\n\n${getAttributionTag()}`;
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

  // 2. GA4 lead event (used for reporting, not bidding).
  gtag('event', 'generate_lead', {
    event_category: 'WhatsApp_Lead',
    event_label: sourceSection,
    value: estimatedValue,
    currency: 'IDR',
  });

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
