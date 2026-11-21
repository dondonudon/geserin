import type { ReactNode } from 'react';
import { Analytics } from '@/components/analytics/Analytics';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import type { Dictionary } from '@/i18n/types';
import { jakarta } from '@/lib/font';
import '@/app/globals.css';

/**
 * The document shell shared by both root layouts.
 *
 * Each locale owns a root layout (`app/(id)` and `app/(en)`) purely so `<html
 * lang>` can be correct: a nested layout cannot change the `lang` attribute,
 * and an English page marked `lang="id"` is read out with Indonesian
 * pronunciation by screen readers. Everything else lives here once.
 */
export function RootDocument({ dict, children }: { dict: Dictionary; children: ReactNode }) {
  return (
    <html lang={dict.htmlLang} className={jakarta.variable}>
      <body className="font-sans">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-navy-900 focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          {dict.a11y.skipToContent}
        </a>
        {children}
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  );
}
