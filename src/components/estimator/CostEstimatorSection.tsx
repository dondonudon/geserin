'use client';

import { Check, Info, MapPin, Send, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useEstimator } from '@/components/estimator/EstimatorProvider';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import {
  calculateEstimate,
  PROPERTY_ORDER,
  ROUTE_ORDER,
  type PropertyType,
  type RouteType,
} from '@/config/pricing';
import type { Dictionary } from '@/i18n/types';
import { formatIDRRange, formatIDRRangeDisplay, formatLongDate } from '@/lib/formatters';

/** Suggestions only — the input accepts any city, so unsupported routes stay possible. */
const DESTINATION_SUGGESTIONS = [
  'Semarang',
  'Banyumanik',
  'Tembalang',
  'Ungaran',
  'Solo',
  'Yogyakarta',
  'Magelang',
  'Kudus',
  'Pekalongan',
  'Tegal',
  'Salatiga',
  'Jakarta',
  'Bogor',
  'Depok',
  'Tangerang',
  'Bekasi',
  'Bandung',
  'Surabaya',
  'Malang',
] as const;

export function CostEstimatorSection({ dict }: { dict: Dictionary }) {
  const {
    property,
    route,
    addonPacking,
    addonFurniture,
    moveDate,
    destination,
    contactName,
    contactPhone,
    minDate,
    setProperty,
    setRoute,
    setAddonPacking,
    setAddonFurniture,
    setMoveDate,
    setDestination,
    setContactName,
    setContactPhone,
  } = useEstimator();

  const copy = dict.estimator;
  const estimate = calculateEstimate({ property, route, addonPacking, addonFurniture });
  const band = estimate.kind === 'range' ? estimate : null;
  const propertyCopy = copy.properties[property];
  const routeCopy = copy.routes[route];
  // A quote-only pair shows no figure: the card names the ask instead, and the
  // WhatsApp payload carries no estimate so the operator quotes from scratch.
  const priceRangeDisplay = band ? formatIDRRangeDisplay(band.min, band.max) : copy.quoteRange;
  const priceRange = band ? formatIDRRange(band.min, band.max) : copy.quoteMessage;

  const addonsText =
    estimate.addons.length > 0
      ? estimate.addons.map((addon) => copy.addons[addon].title).join(', ')
      : copy.noAddons;

  const message = [
    copy.message.intro,
    '',
    `• *${copy.message.property}:* ${propertyCopy.label}`,
    `• *${copy.message.route}:* ${routeCopy.label}`,
    `• *${copy.message.destination}:* ${destination.trim() || copy.message.emptyDestination}`,
    `• *${copy.message.fleet}:* ${propertyCopy.fleet}`,
    `• *${copy.message.addons}:* ${addonsText}`,
    `• *${copy.message.date}:* ${formatLongDate(moveDate, dict.locale, copy.message.emptyDate)}`,
    `• *${copy.message.estimate}:* ${priceRange}`,
    '',
    copy.message.outro,
  ].join('\n');

  return (
    <section
      id="simulasi"
      aria-labelledby="simulasi-title"
      className="scroll-mt-24 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="simulasi-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          className="mb-12"
        />

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <form
              onSubmit={(event) => event.preventDefault()}
              className="space-y-6 lg:col-span-7"
              aria-describedby="estimasi-catatan"
            >
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-extrabold text-navy-900">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-extrabold text-white">
                    1
                  </span>
                  {copy.propertyLegend}
                </legend>

                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  {PROPERTY_ORDER.map((id: PropertyType) => (
                    <label key={id} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name="property-type"
                        value={id}
                        checked={property === id}
                        onChange={() => setProperty(id, { track: true })}
                        className="peer sr-only"
                      />
                      <span className="block h-full rounded-xl border-2 border-slate-200 bg-white p-3.5 pr-8 transition peer-checked:border-emerald-500 peer-checked:bg-emerald-50/50 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-600 peer-focus-visible:ring-offset-2 hover:border-emerald-500">
                        <span className="block text-sm font-bold text-navy-900">
                          {copy.properties[id].label}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {copy.properties[id].subtitle}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                      >
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-extrabold text-navy-900">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-extrabold text-white">
                    2
                  </span>
                  {copy.routeLegend}
                </legend>

                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {ROUTE_ORDER.map((id: RouteType) => (
                    <label key={id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="route-type"
                        value={id}
                        checked={route === id}
                        onChange={() => setRoute(id)}
                        className="peer sr-only"
                      />
                      <span className="flex h-full min-h-12 items-center justify-center rounded-xl border-2 border-slate-200 bg-white px-1.5 py-2.5 text-center text-[11px] font-bold leading-tight text-navy-900 transition peer-checked:border-emerald-500 peer-checked:bg-emerald-50/50 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-600 peer-focus-visible:ring-offset-2 hover:border-emerald-500 sm:px-2 sm:text-sm">
                        {copy.routes[id].segmentLabel}
                      </span>
                    </label>
                  ))}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">{routeCopy.hint}</p>

                <div className="mt-3">
                  <label
                    htmlFor="destination"
                    className="flex items-center gap-1.5 text-xs font-bold text-navy-900"
                  >
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-emerald-700" />
                    <span>
                      {copy.destinationLabel}{' '}
                      <span className="font-medium text-slate-500">{copy.destinationOptional}</span>
                    </span>
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="destination"
                      type="text"
                      value={destination}
                      onChange={(event) => setDestination(event.target.value)}
                      list="destination-cities"
                      maxLength={80}
                      autoComplete="off"
                      placeholder={copy.destinationPlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-3.5 text-sm font-semibold text-navy-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <datalist id="destination-cities">
                    {DESTINATION_SUGGESTIONS.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {copy.destinationHelper}
                  </p>
                </div>
              </fieldset>

              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-extrabold text-navy-900">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-extrabold text-white">
                    3
                  </span>
                  {copy.addonsLegend}
                </legend>

                <div className="mt-2.5 space-y-2.5">
                  <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-colors has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50/40 hover:border-emerald-500">
                    <span className="flex items-start gap-3">
                      <input
                        id="addon-packing"
                        type="checkbox"
                        checked={addonPacking}
                        onChange={(event) => setAddonPacking(event.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-emerald-700"
                      />
                      <span>
                        <span className="block text-sm font-bold text-navy-900">
                          {copy.addons.packing.title}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {copy.addons.packing.description}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-bold text-emerald-700">
                      {copy.addons.packing.feeLabel}
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-colors has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50/40 hover:border-emerald-500">
                    <span className="flex items-start gap-3">
                      <input
                        id="addon-furniture"
                        type="checkbox"
                        checked={addonFurniture}
                        onChange={(event) => setAddonFurniture(event.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-emerald-700"
                      />
                      <span>
                        <span className="block text-sm font-bold text-navy-900">
                          {copy.addons.furniture.title}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {copy.addons.furniture.description}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-bold text-slate-500">
                      {copy.addons.furniture.feeLabel}
                    </span>
                  </label>
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="move-date"
                  className="flex items-center gap-2 text-sm font-extrabold text-navy-900"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-extrabold text-white">
                    4
                  </span>
                  {copy.dateLabel}
                </label>
                <input
                  id="move-date"
                  type="date"
                  value={moveDate}
                  min={minDate || undefined}
                  onChange={(event) => setMoveDate(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm font-semibold text-navy-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600 sm:w-64"
                />
                <p className="mt-2 text-xs text-slate-500">{copy.dateNote}</p>
              </div>

              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-extrabold text-navy-900">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-extrabold text-white">
                    5
                  </span>
                  {copy.contactLegend}{' '}
                  <span className="font-medium text-slate-500">{copy.contactOptional}</span>
                </legend>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {copy.contactHelper}
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      {copy.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(event) => setContactName(event.target.value)}
                      maxLength={80}
                      autoComplete="name"
                      placeholder={copy.namePlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-navy-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="sr-only">
                      {copy.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      value={contactPhone}
                      onChange={(event) => setContactPhone(event.target.value)}
                      maxLength={20}
                      autoComplete="tel"
                      placeholder={copy.phonePlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-navy-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>
              </fieldset>
            </form>

            <aside
              aria-labelledby="estimasi-hasil"
              className="rounded-2xl bg-navy-900 p-6 text-white shadow-xl shadow-navy-900/20 sm:p-7 lg:sticky lg:top-28 lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-navy-800 pb-4">
                <span
                  id="estimasi-hasil"
                  className="text-xs font-bold uppercase tracking-wider text-emerald-400"
                >
                  {copy.resultEyebrow}
                </span>
                <Sparkles aria-hidden="true" className="h-4 w-4 text-emerald-400" />
              </div>

              <div className="space-y-4 py-5">
                <div>
                  <span className="block text-xs text-slate-400">{copy.fleetLabel}</span>
                  <div className="mt-0.5 flex items-center gap-2 text-base font-extrabold text-white sm:text-lg">
                    <Truck aria-hidden="true" className="h-5 w-5 shrink-0 text-emerald-400" />
                    <span>{propertyCopy.fleet}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl border border-navy-700 bg-navy-800/80 p-3">
                    <span className="block text-xs text-slate-400">{copy.crewLabel}</span>
                    <span className="mt-0.5 block text-base font-extrabold text-white">
                      {propertyCopy.crew}
                    </span>
                  </div>
                  <div className="rounded-xl border border-navy-700 bg-navy-800/80 p-3">
                    <span className="block text-xs text-slate-400">{copy.protectionLabel}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-base font-extrabold text-emerald-400">
                      <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                      {copy.protectionValue}
                    </span>
                  </div>
                </div>

                <div className="border-t border-navy-800 pt-3">
                  <span className="block text-xs text-slate-400">
                    {band ? copy.priceLabel : copy.quoteLabel}
                  </span>
                  <p
                    aria-live="polite"
                    className="mt-1 text-xl font-extrabold leading-tight text-emerald-400 tabular-nums sm:text-2xl"
                  >
                    {priceRangeDisplay}
                  </p>
                  <p id="estimasi-catatan" className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    {band ? copy.note : copy.quoteNote}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Info aria-hidden="true" className="h-3 w-3 shrink-0" />
                    {copy.zoneLabel}: {routeCopy.label}
                  </p>
                  {destination.trim() ? (
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
                      <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" />
                      {copy.destinationSummaryLabel}: {destination.trim()}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-2">
                <WhatsAppButton
                  sourceSection="cost_estimator_cta"
                  estimatedValue={band?.min ?? 0}
                  message={message}
                  contact={{ name: contactName, phone: contactPhone }}
                  leadContext={{
                    service: propertyCopy.label,
                    route: routeCopy.label,
                    destination: destination.trim() || undefined,
                    moveDate: moveDate || undefined,
                    estimateMin: band?.min,
                    estimateMax: band?.max,
                  }}
                  locale={dict.locale}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-800"
                >
                  <Send aria-hidden="true" className="h-4 w-4" />
                  <span>{copy.cta}</span>
                </WhatsAppButton>
                <p className="text-center text-[11px] text-slate-400">{copy.subtext}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
