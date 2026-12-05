import { Clock, Mail, MapPin, MapPinned, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { company } from '@/config/company';
import { GUIDE_HUB_PATH } from '@/config/guides';
import { EN_MOVERS_PATH, PRICE_PAGE_PATH } from '@/config/pages';
import { ROUTE_ORDER, routePath } from '@/config/routes';
import { servicePath } from '@/config/services';
import { site } from '@/config/site';
import { EN_MOVERS } from '@/content/en/movers';
import { GUIDE_CHROME } from '@/content/guides';
import type { Dictionary } from '@/i18n/types';
import { mapsAddressLine } from '@/lib/maps';

/**
 * Footer.
 *
 * Three columns, not five. The version before this one repeated the whole
 * header navigation, then six services, then six corridors as a vertical list —
 * about twenty links, four of which duplicated the navbar directly above. A
 * footer is a directory of *destinations the header does not carry*, not a
 * second menu.
 *
 * So: services (the money pages), contact (the conversion path), and the
 * corridors demoted to one wrapped line of city names. Every remaining link
 * still points at a real page, and the section anchors that used to live here
 * are gone — on a subpage they scrolled nowhere.
 */
export function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  const copy = dict.footer;
  /**
   * Legal-entity attribution for the bottom bar. The sentence comes from the
   * dictionary, but `{legalName}` is filled from config: the invoice, the About
   * page and the JSON-LD node must all show the same string, and a hand-typed
   * variant here would split the entity.
   */
  const operatedBy = copy.operatedBy.replace('{legalName}', company.legalName);
  const waAria = dict.a11y.waChatAria.replace('{number}', site.waDisplay);
  /**
   * English pages get an English directory. Every link in the Indonesian
   * services column points at an Indonesian page, and a footer full of pages
   * the visitor cannot read is the same dead-end problem the header had with
   * dead anchors — so the English footer lists the English destinations only.
   */
  const isEnglish = dict.locale === 'en';

  /** Sections of the English homepage, which is where `/en/...` pages root to. */
  const enSections = [
    { href: '/en#paket', label: dict.nav.packages },
    { href: '/en#simulasi', label: dict.nav.estimator },
    { href: '/en#cara-kerja', label: dict.nav.process },
    { href: '/en#faq', label: dict.nav.faq },
  ] as const;

  return (
    <footer className="border-t border-navy-800 bg-navy-900 pt-14 pb-28 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-navy-800 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link
              href={isEnglish ? '/en' : '/'}
              className="inline-block rounded-lg"
              aria-label={`${site.name} — ${dict.a11y.backToTop}`}
            >
              <BrandLogo variant="dark" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">{copy.tagline}</p>
            <p className="text-sm font-semibold text-slate-300">{copy.serviceLine}</p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={`${site.name} di Instagram`}
                className="rounded-lg border border-navy-700 p-2 text-slate-400 transition-colors hover:border-emerald-500/60 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={site.maps.profile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.mapsLabel}
                className="rounded-lg border border-navy-700 p-2 text-slate-400 transition-colors hover:border-emerald-500/60 hover:text-white"
              >
                <MapPinned aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label={dict.services.footerHeading} className="space-y-3 lg:col-span-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {dict.services.footerHeading}
            </h2>
            <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {isEnglish ? (
                <>
                  <li>
                    <Link
                      href={EN_MOVERS_PATH}
                      className="rounded font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      {EN_MOVERS.entry.linkLabel}
                    </Link>
                  </li>
                  {enSections.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="rounded transition-colors hover:text-emerald-400"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </>
              ) : (
                <>
                  {dict.services.order.map((id) => (
                    <li key={id}>
                      <Link
                        href={servicePath(id)}
                        className="rounded transition-colors hover:text-emerald-400"
                      >
                        {dict.services.items[id].title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={PRICE_PAGE_PATH}
                      className="rounded font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      {dict.services.priceLabel}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={GUIDE_HUB_PATH}
                      className="rounded transition-colors hover:text-emerald-400"
                    >
                      {GUIDE_CHROME.hubLabel}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </nav>

          <div className="space-y-3 lg:col-span-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {copy.contactHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="leading-relaxed">{mapsAddressLine()}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" />
                <WhatsAppButton
                  sourceSection="footer_wa"
                  message={dict.wa.footer}
                  aria-label={waAria}
                  className="text-left transition-colors hover:text-white"
                >
                  {site.waDisplay}
                </WhatsAppButton>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href={`mailto:${site.email}`} className="rounded transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{copy.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/*
          The corridors as one line rather than a seven-item list. They stay
          crawlable and reachable from every page, without turning the footer
          into a second sitemap.

          Suppressed on English pages: the corridor pages are written in
          Indonesian, so offering seven of them to a visitor who arrived for an
          English page would hand them seven dead ends.
        */}
        {isEnglish ? null : (
          <nav
            aria-label={dict.routes.footerHeading}
            className="flex flex-col gap-2 border-b border-navy-800 py-5 text-sm sm:flex-row sm:items-center sm:gap-3"
          >
            <h2 className="shrink-0 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {dict.routes.footerHeading}
            </h2>
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-400">
              {ROUTE_ORDER.map((id, index) => (
                <li key={id} className="flex items-center gap-2">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-navy-600">
                      ·
                    </span>
                  ) : null}
                  <Link
                    href={routePath(id)}
                    className="rounded transition-colors hover:text-emerald-400"
                  >
                    {dict.routes.items[id].title.replace('Jasa Pindah ', '')}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{copy.copyright.replace('{year}', String(year))}</span>
            <span aria-hidden="true" className="text-navy-600">·</span>
            <span>{operatedBy}</span>
            {/* The About page is Indonesian-only, so it is not offered here. */}
            {isEnglish ? null : (
              <>
                <span aria-hidden="true" className="text-navy-600">·</span>
                <Link href={company.path} className="transition-colors hover:text-slate-300">
                  {copy.aboutLabel}
                </Link>
              </>
            )}
          </p>
          <p className="text-center sm:text-right">{copy.bottomLine}</p>
        </div>
      </div>
    </footer>
  );
}
