import { en } from './en';
import { id } from './id';
import type { Dictionary, Locale } from './types';

export type { Dictionary, Locale } from './types';

/** The site defaults to Indonesian: `/` is ID, `/en` is English. */
export const DEFAULT_LOCALE: Locale = 'id';

const DICTIONARIES: Record<Locale, Dictionary> = { id, en };

/**
 * Language names are endonyms — they stay written in their own language in
 * every locale, which is what users expect from a language switcher.
 */
export const LANGUAGE_META: Record<Locale, { short: string; name: string }> = {
  id: { short: 'ID', name: 'Bahasa Indonesia' },
  en: { short: 'EN', name: 'English' },
};

export const LOCALES: readonly Locale[] = ['id', 'en'];

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
