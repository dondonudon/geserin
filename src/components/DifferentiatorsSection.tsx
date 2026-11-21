import { BadgeCheck, ClipboardList, PackageCheck, Wrench, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { DifferentiatorId, Dictionary } from '@/i18n/types';

const ICONS: Record<DifferentiatorId, LucideIcon> = {
  packing: PackageCheck,
  price: BadgeCheck,
  assembly: Wrench,
  inventory: ClipboardList,
};

export function DifferentiatorsSection({ dict }: { dict: Dictionary }) {
  const copy = dict.differentiators;

  return (
    <section
      id="keunggulan"
      aria-labelledby="keunggulan-title"
      className="scroll-mt-24 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="keunggulan-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          className="mb-14"
        />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {copy.order.map((id) => {
            const Icon = ICONS[id];
            const { title, description } = copy.items[id];

            return (
              <li
                key={id}
                className="group rounded-2xl border border-slate-200/80 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-emerald-500/60 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-extrabold text-navy-900">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
