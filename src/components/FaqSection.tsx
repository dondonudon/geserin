'use client';

import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import type { Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';

export function FaqSection({
  dict,
  items,
  eyebrow,
  title,
}: {
  dict: Dictionary;
  /**
   * Page-specific Q&A. When omitted the homepage list is used. Whatever is
   * passed here MUST be the same array the page feeds to `buildServiceStructuredData`,
   * otherwise the FAQ rich result advertises questions the visitor cannot see.
   */
  items?: readonly { id: string; question: string; answer: string }[];
  eyebrow?: string;
  title?: string;
}) {
  const copy = dict.faq;
  const entries = items ?? copy.items;
  const [openId, setOpenId] = useState<string | null>(entries[0]?.id ?? null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            {eyebrow ?? copy.eyebrow}
          </span>
          <h2 id="faq-title" className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900">
            {title ?? copy.title}
          </h2>
        </div>

        <div className="space-y-3.5">
          {entries.map((entry) => {
            const isOpen = openId === entry.id;
            const buttonId = `faq-button-${entry.id}`;
            const panelId = `faq-panel-${entry.id}`;

            return (
              <div
                key={entry.id}
                className={cn(
                  'overflow-hidden rounded-2xl border transition-colors',
                  isOpen
                    ? 'border-emerald-500/50 bg-white'
                    : 'border-slate-200 bg-slate-50/70 hover:border-slate-300',
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : entry.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left text-base font-bold text-navy-900"
                  >
                    <span>{entry.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'h-5 w-5 shrink-0 text-emerald-700 transition-transform duration-200',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                      {entry.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-600">
            <span className="block font-bold text-navy-900">{copy.helpTitle}</span>
            {copy.helpDescription}
          </p>
          <WhatsAppButton
            sourceSection="faq_cta"
            message={dict.wa.faq}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4 text-emerald-400" />
            <span>{dict.cta.askAdmin}</span>
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
