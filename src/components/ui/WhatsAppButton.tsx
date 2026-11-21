'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { handleWhatsAppConversion } from '@/lib/tracking';

interface WhatsAppButtonProps {
  /** Pre-filled message in the page language; the attribution tag is appended for you. */
  message: string;
  /** Section identifier used in analytics, e.g. `hero_cta`. */
  sourceSection: string;
  estimatedValue?: number;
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
  className,
  children,
  'aria-label': ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => handleWhatsAppConversion({ message, sourceSection, estimatedValue })}
      className={cn('cursor-pointer', className)}
    >
      {children}
    </button>
  );
}
