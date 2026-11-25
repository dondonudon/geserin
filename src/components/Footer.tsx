import { Clock, Mail, MapPin, MapPinned, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { company } from '@/config/company';
import { PRICE_PAGE_PATH } from '@/config/pages';
import { ROUTE_ORDER, routePath } from '@/config/routes';
import { servicePath } from '@/config/services';
import { NAV_ITEMS, site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';
import { mapsAddressLine } from '@/lib/maps';

export function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  const copy = dict.footer;
  const waAria = dict.a11y.waChatAria.replace('{number}', site.waDisplay);

  return (
    <footer className="border-t border-navy-800 bg-navy-900 pt-16 pb-28 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-navy-800 pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <a
              href="#atas"
              className="inline-block rounded-lg"
              aria-label={`${site.name} — ${dict.a11y.backToTop}`}
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">{copy.tagline}</p>
            <p className="text-sm font-semibold text-slate-300">{copy.serviceLine}</p>
          </div>

          <nav aria-label={dict.a11y.footerNav} className="space-y-3 md:col-span-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {copy.navHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="rounded transition-colors hover:text-emerald-400">
                    {dict.nav[item.key]}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href={company.path}
                  className="rounded transition-colors hover:text-emerald-400"
                >
                  {copy.aboutLabel}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-6 md:col-span-3">
            <nav aria-label={dict.services.footerHeading} className="space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                {dict.services.footerHeading}
              </h2>
              <ul className="space-y-2.5 text-sm">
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
              </ul>
            </nav>

            {/*
              The corridor pages are otherwise reachable only from the
              inter-city hub, so every page in the site links to them here.
              Sitewide anchor text is what gives them crawl depth.
            */}
            <nav aria-label={dict.routes.footerHeading} className="space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                {dict.routes.footerHeading}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {ROUTE_ORDER.map((id) => (
                  <li key={id}>
                    <Link
                      href={routePath(id)}
                      className="rounded transition-colors hover:text-emerald-400"
                    >
                      {dict.routes.items[id].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {copy.contactHeading}
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{mapsAddressLine()}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPinned aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={site.maps.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded transition-colors hover:text-white"
                >
                  {copy.mapsLabel}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={site.social.instagram}
                  target="_blank"
                  /* `rel="me"` marks this as the site owner's own profile, which
                     is the same claim the JSON-LD `sameAs` makes in machine form. */
                  rel="me noopener noreferrer"
                  className="rounded transition-colors hover:text-white"
                >
                  @geserin.jasapindahbarang
                </a>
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
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>{copy.copyright.replace('{year}', String(year))}</p>
          <p>{copy.bottomLine}</p>
        </div>
      </div>
    </footer>
  );
}
