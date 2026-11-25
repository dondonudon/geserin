import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';

export function HowItWorksSection({ dict }: { dict: Dictionary }) {
  const copy = dict.process;

  return (
    <section
      id="cara-kerja"
      aria-labelledby="cara-kerja-title"
      className="scroll-mt-24 border-t border-slate-200/70 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="cara-kerja-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          className="mb-14"
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-12 hidden border-t border-dashed border-slate-300 lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.order.map((id, index) => (
              <li key={id} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div
                  className={cn(
                    'mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-base font-extrabold',
                    index === copy.order.length - 1
                      ? 'bg-navy-900 text-emerald-400'
                      : 'bg-emerald-700 text-white',
                  )}
                >
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-extrabold text-navy-900">{copy.steps[id].title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {copy.steps[id].description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
