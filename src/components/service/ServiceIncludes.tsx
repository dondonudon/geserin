import type { ServiceContent } from '@/content/services';

/**
 * Scope table rendered as a numbered list. Numbering is not decoration: it is
 * what lets a visitor (and a sales rep on the phone) tick items off one by one
 * instead of arguing later about what "all included" meant.
 */
export function ServiceIncludes({ service }: { service: ServiceContent }) {
  return (
    <section
      aria-labelledby="service-includes-title"
      className="border-y border-slate-200/70 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="service-includes-title"
            className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
          >
            {service.included.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {service.included.description}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.included.items.map((item, index) => (
            <li
              key={item.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-sm font-extrabold text-emerald-400">
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-extrabold text-navy-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
