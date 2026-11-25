'use client';

import { Calculator, MessageCircle } from 'lucide-react';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import type { Dictionary } from '@/i18n/types';

/**
 * Mobile-only conversion bar (SYSTEM_DESIGN.md §4).
 * The footer reserves `pb-28` so this bar never covers legal copy.
 *
 * `primaryHref` exists because the default target is the on-page estimator, and
 * a page without one would render a button that scrolls nowhere. Pages without
 * the estimator point it at the price page instead.
 */
export function MobileStickyCtaBar({
  dict,
  primaryHref = '#simulasi',
}: {
  dict: Dictionary;
  primaryHref?: string;
}) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pt-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={primaryHref}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3 py-3 text-xs font-bold text-white"
        >
          <Calculator aria-hidden="true" className="h-4 w-4 text-emerald-400" />
          <span>{dict.cta.calculateShort}</span>
        </a>

        <WhatsAppButton
          sourceSection="mobile_sticky_bar"
          message={dict.wa.stickyBar}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-3 text-xs font-bold text-white transition-colors active:bg-emerald-800"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          <span>{dict.cta.chat}</span>
        </WhatsAppButton>
      </div>
    </div>
  );
}
