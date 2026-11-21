'use client';

import { useEffect, useState } from 'react';
import { LANGUAGE_META, LOCALES } from '@/i18n';
import type { Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';

/**
 * ID / EN switcher.
 *
 * This is a real navigation between two root layouts, not a client-side toggle:
 * `/` and `/en` each render their own `<html lang>`, so search engines index
 * both and screen readers pronounce each page correctly. A plain `<a>` is used
 * because the framework must do a document navigation to swap the root layout.
 *
 * `?layanan=` (Search Ads message-match) is carried across so switching
 * language never drops the visitor back to the generic hero. UTM/gclid are not
 * carried: they are already persisted in sessionStorage, and replaying them
 * would double-count the visit.
 */
export function LanguageSwitcher({
  dict,
  size = 'compact',
  className,
}: {
  dict: Dictionary;
  size?: 'compact' | 'comfortable';
  className?: string;
}) {
  const [search, setSearch] = useState('');

  /* eslint-disable react-hooks/set-state-in-effect -- intentional post-hydration read of the query string; keeping the href static on the server avoids a hydration mismatch */
  useEffect(() => {
    const layanan = new URLSearchParams(window.location.search).get('layanan');
    setSearch(layanan ? `?layanan=${encodeURIComponent(layanan)}` : '');
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const comfortable = size === 'comfortable';

  return (
    <div
      role="group"
      aria-label={dict.a11y.languageLabel}
      className={cn(
        'inline-flex shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-slate-100 p-0.5',
        className,
      )}
    >
      {LOCALES.map((locale) => {
        const active = locale === dict.locale;
        const meta = LANGUAGE_META[locale];

        return (
          <a
            key={locale}
            href={`${active ? dict.path : dict.alternatePath}${search}`}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? 'page' : undefined}
            /* WCAG 2.5.3 Label in Name: the accessible name has to start with
               the visible two-letter code, so speech input ("click EN") works. */
            aria-label={`${meta.short} — ${meta.name}`}
            className={cn(
              'rounded-full font-extrabold uppercase tracking-wide transition-colors',
              comfortable ? 'px-4 py-2 text-xs' : 'px-2.5 py-1.5 text-[11px]',
              active
                ? 'bg-white text-navy-900 shadow-sm ring-1 ring-slate-200/80'
                : 'text-slate-600 hover:text-navy-900',
            )}
          >
            {meta.short}
          </a>
        );
      })}
    </div>
  );
}
