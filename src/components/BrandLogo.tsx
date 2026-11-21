import Image from 'next/image';
import { cn } from '@/lib/cn';

const ASSETS = {
  /** Navy wordmark for white / light surfaces (navbar). */
  light: { src: '/assets/logo-geserin-light.svg', width: 1453, height: 285 },
  /** White wordmark for the deep-navy footer. */
  dark: { src: '/assets/logo-geserin-dark.svg', width: 1452, height: 286 },
} as const;

interface BrandLogoProps {
  variant?: keyof typeof ASSETS;
  className?: string;
  priority?: boolean;
}

/**
 * Brand logo wrapper.
 *
 * The official artwork lives in `public/assets/`, so the owner can drop in a
 * new export without touching component code. The files are pre-cropped to
 * their ink bounds — swapping in a full-canvas export would reintroduce the
 * built-in padding.
 */
export function BrandLogo({ variant = 'light', className, priority = false }: BrandLogoProps) {
  const asset = ASSETS[variant];

  return (
    <Image
      src={asset.src}
      alt="Geserin"
      width={asset.width}
      height={asset.height}
      priority={priority}
      unoptimized
      className={cn('h-9 w-auto sm:h-10', className)}
    />
  );
}
