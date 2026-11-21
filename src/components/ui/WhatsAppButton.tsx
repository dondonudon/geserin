'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { LeadContact, LeadContext } from '@/lib/lead-intake';
import { handleWhatsAppConversion } from '@/lib/tracking';

interface WhatsAppButtonProps {
  /** Pre-filled message in the page language; the attribution tag is appended for you. */
  message: string;
  /** Section identifier used in analytics, e.g. `hero_cta`. */
  sourceSection: string;
  estimatedValue?: number;
  /**
   * Optional contact captured on the page. When both fields are usable the lead
   * is also persisted to the dashboard, so a visitor who never actually sends
   * the WhatsApp message is still followable.
   */
  contact?: LeadContact;
  /** Estimator snapshot forwarded with the persisted lead. */
  leadContext?: LeadContext;
  /** Page locale, recorded on the persisted lead. */
  locale?: string;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}

/**
 * The only way primary CTAs reach WhatsApp.
 * Raw `<a href="https://wa.me/...">` links bypass conversion tracking.
 */
export function WhatsAppButton({
  message,
  sourceSection,
  estimatedValue = 0,
  contact,
  leadContext,
  locale,
  className,
  children,
  'aria-label': ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() =>
        handleWhatsAppConversion({
          message,
          sourceSection,
          estimatedValue,
          contact,
          leadContext,
          locale,
        })
      }
      className={cn('cursor-pointer', className)}
    >
      {children}
    </button>
  );
}
