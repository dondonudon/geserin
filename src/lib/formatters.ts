/** Indonesian Rupiah formatters (single source of truth for money display). */

import type { Locale } from '@/i18n/types';

const idrFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** `Rp 1.300.000` */
export function formatIDR(value: number): string {
  return idrFormatter.format(value).replace(/\u00A0/g, ' ');
}

/** `Rp 1.300.000 – Rp 1.600.000` */
export function formatIDRRange(min: number, max: number): string {
  return `${formatIDR(min)} – ${formatIDR(max)}`;
}

/**
 * Same range for visual output. Non-breaking spaces keep each amount intact so
 * narrow cards wrap between the amounts, never inside `Rp 1.300.000`.
 */
export function formatIDRRangeDisplay(min: number, max: number): string {
  return `${formatIDR(min).replaceAll(' ', '\u00A0')} – ${formatIDR(max).replaceAll(' ', '\u00A0')}`;
}

/**
 * `Senin, 24 November 2026` / `Monday, 24 November 2026`.
 *
 * Rupiah stays IDR in both languages, but dates follow the language of the page
 * so an English visitor never reads Indonesian weekday names.
 */
export function formatLongDate(value: string, locale: Locale, emptyLabel: string): string {
  if (!value) return emptyLabel;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** Local `YYYY-MM-DD` (never UTC — avoids an off-by-one day in WIB). */
export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}
