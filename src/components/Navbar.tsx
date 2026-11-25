'use client';

import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/BrandLogo';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { NAV_ITEMS } from '@/config/site';
import type { Dictionary } from '@/i18n/types';

/**
 * Navbar with a fixed header and a mobile sheet.
 *
 * The nav items are *section* anchors (`#paket`, `#simulasi`, …) which only
 * exist on pages that render those sections — the homepage, the service pages
 * and the inter-city hub. On `/tentang`, `/harga` and the route pages, a bare
 * `#paket` changes the URL hash and scrolls nowhere, which reads as a broken
 * link. So off those pages the hrefs are rooted (`/#paket`): the visitor lands
 * on the homepage section that does exist.
 */
export function Navbar({ dict }: { dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /**
   * `/en` and its children are a separate section tree: their anchors live on
   * the English homepage, not the Indonesian one. Rooting an anchored nav item
   * at `/` from an English page would drop the visitor into Indonesian copy
   * mid-session.
   */
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  /** Pages that render every section the nav points at. */
  const hasSections = pathname === '/' || pathname === '/en';
  const localeRoot = isEnglish ? '/en' : '/';
  const navHref = (href: string) => (hasSections ? href : `${localeRoot}${href}`);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-3">
          <a href={hasSections ? '#atas' : localeRoot} className="shrink-0 rounded-lg">
            <BrandLogo priority />
          </a>

          <nav
            aria-label={dict.a11y.primaryNav}
            className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={navHref(item.href)}
                className="rounded-md py-2 transition-colors hover:text-emerald-700"
              >
                {dict.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitcher dict={dict} />
            </div>

            <WhatsAppButton
              sourceSection="navbar_cta"
              message={dict.wa.navbar}
              className="hidden items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-emerald-500/25 transition-colors hover:bg-emerald-800 sm:inline-flex"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span>{dict.cta.consult}</span>
            </WhatsAppButton>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu-seluler"
              aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
              onClick={() => setOpen((value) => !value)}
              className="rounded-xl p-2.5 text-navy-900 transition-colors hover:bg-slate-100 lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="h-6 w-6" />
              ) : (
                <Menu aria-hidden="true" className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        id="menu-seluler"
        hidden={!open}
        className="border-t border-slate-100 bg-white shadow-lg lg:hidden"
      >
        <nav aria-label={dict.a11y.mobileNav} className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          {/* Below `sm` the header has no room for the switcher next to the
              logo, so it lives here where it can keep a full touch target. */}
          <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:hidden">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {dict.a11y.languageLabel}
            </span>
            <LanguageSwitcher dict={dict} size="comfortable" />
          </div>

          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={navHref(item.href)}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-semibold text-navy-900 transition-colors hover:bg-slate-50"
                >
                  {dict.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>

          <WhatsAppButton
            sourceSection="mobile_menu_cta"
            message={dict.wa.mobileMenu}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span>{dict.cta.consultLong}</span>
          </WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
