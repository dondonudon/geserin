import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'center',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      <span
        className={cn(
          'text-xs font-extrabold uppercase tracking-widest',
          tone === 'dark' ? 'text-emerald-400' : 'text-emerald-700',
        )}
      >
        {eyebrow}
      </span>
      <h2
        id={id}
        className={cn(
          'mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl',
          tone === 'dark' ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-3 text-base leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-slate-300' : 'text-slate-600',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
