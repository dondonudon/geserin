'use client';

import {
  ArrowRight,
  Calculator,
  Check,
  ChevronRight,
  Home,
  MapPin,
  MessageCircle,
  Receipt,
  ShieldCheck,
  Truck,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useEstimator } from '@/components/estimator/EstimatorProvider';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import type {
  ChecklistId,
  Dictionary,
  TrustId,
} from '@/i18n/types';

const TRUST_ICONS: Record<TrustId, LucideIcon> = {
  safe: ShieldCheck,
  fleet: Truck,
  price: Receipt,
};

/** Icon + visual state per checklist step; the copy comes from the dictionary. */
const CHECKLIST_VISUALS: Record<ChecklistId, { state: 'done' | 'active' | 'next' }> = {
  furniture: { state: 'done' },
  boxing: { state: 'done' },
  loading: { state: 'active' },
  unload: { state: 'next' },
};

export function HeroSection({ dict }: { dict: Dictionary }) {
  const { intent } = useEstimator();
  const headline = intent ? dict.hero.headlines[intent] : dict.hero.headlines.default;
  const badge = intent ? dict.hero.badges[intent] : dict.hero.badges.default;

  return (
    <section
      id="atas"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-slate-200/70 bg-slate-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-slate [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[380px] rounded-full bg-emerald-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-900 shadow-xs sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
              <span>{badge}</span>
            </div>

            <h1
              id="hero-title"
              className="text-[2.25rem] font-extrabold leading-[1.14] tracking-tight text-navy-900 [hyphens:auto] [word-spacing:0.06em] sm:text-[2.75rem] lg:text-[2.7rem] xl:text-[2.95rem]"
            >
              {headline.map((part, index) => (
                <span key={index}>
                  {part.break ? <br className="hidden xl:inline" /> : null}
                  {/* Large display text clears AA at 3:1, so the accent word can
                      stay one step lighter than body-size emerald text. */}
                  <span className={part.accent ? 'text-emerald-600' : undefined}>{part.text}</span>
                </span>
              ))}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {dict.hero.intro.map((part, index) => {
                if (part.strong) {
                  return (
                    <strong key={index} className="font-semibold text-navy-900">
                      {part.text}
                    </strong>
                  );
                }
                if (part.em) {
                  return <em key={index}>{part.text}</em>;
                }
                return <span key={index}>{part.text}</span>;
              })}
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-col gap-3.5 sm:flex-row">
                <a
                  href="#simulasi"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-navy-900 px-7 py-4 text-base font-bold text-white shadow-lg shadow-navy-900/15 transition-colors hover:bg-navy-800"
                >
                  <Calculator aria-hidden="true" className="h-5 w-5 text-emerald-400" />
                  <span>{dict.cta.calculate}</span>
                </a>

                <WhatsAppButton
                  sourceSection="hero_cta"
                  message={dict.wa.hero}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-700 px-7 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  <span>{dict.cta.survey}</span>
                </WhatsAppButton>
              </div>

              <p className="flex items-start gap-1.5 text-xs font-medium text-slate-500">
                <Zap aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>{dict.hero.microcopy}</span>
              </p>
            </div>

            <dl className="grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200/90 pt-5">
              {dict.hero.trustOrder.map((id) => {
                const Icon = TRUST_ICONS[id];
                const { title, caption } = dict.hero.trust[id];

                return (
                  <div key={id}>
                    <dt className="flex flex-col gap-1 text-base font-extrabold text-navy-900 sm:flex-row sm:items-center sm:gap-1.5 sm:text-lg">
                      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-emerald-500" />
                      <span>{title}</span>
                    </dt>
                    <dd className="mt-0.5 text-xs text-slate-500 sm:text-sm">{caption}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-navy-900"
              />

              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {dict.hero.card.eyebrow}
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-navy-900">
                    {dict.hero.card.title}
                  </h2>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  {dict.hero.card.badge}
                </span>
              </div>

              <div className="my-4 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs sm:text-sm">
                <div className="flex min-w-0 items-center gap-2 font-bold text-navy-900">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="truncate">{dict.hero.card.origin}</span>
                </div>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" />
                <div className="flex min-w-0 items-center gap-2 font-bold text-navy-900">
                  <Home aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span className="truncate">{dict.hero.card.destination}</span>
                </div>
              </div>

              <ol className="space-y-3">
                {dict.hero.card.checklistOrder.map((id, index) => {
                  const { state } = CHECKLIST_VISUALS[id];
                  const { title, description } = dict.hero.card.checklist[id];

                  return (
                    <li
                      key={id}
                      className={
                        state === 'done'
                          ? 'flex items-start gap-3.5 rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3'
                          : state === 'active'
                            ? 'flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50 p-3'
                            : 'flex items-start gap-3.5 rounded-xl border border-dashed border-slate-300 bg-white p-3'
                      }
                    >
                      <span
                        className={
                          state === 'done'
                            ? 'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white'
                            : state === 'active'
                              ? 'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white'
                              : 'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600'
                        }
                      >
                        {state === 'done' ? (
                          <Check aria-hidden="true" className="h-3.5 w-3.5 stroke-[3]" />
                        ) : state === 'active' ? (
                          <Truck aria-hidden="true" className="h-3.5 w-3.5" />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-navy-900">{title}</p>
                        <p
                          className={
                            state === 'next'
                              ? 'mt-0.5 text-xs text-slate-500'
                              : 'mt-0.5 text-xs text-slate-600'
                          }
                        >
                          {description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                    {dict.hero.card.checklistOrder.length}
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-navy-900">{dict.hero.card.crewTitle}</p>
                    <p className="text-slate-500">{dict.hero.card.crewCaption}</p>
                  </div>
                </div>
                <a
                  href="#simulasi"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700 transition-colors hover:text-emerald-800"
                >
                  {dict.cta.checkPrice}
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
