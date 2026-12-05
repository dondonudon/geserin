import Link from 'next/link';
import { MapPin, MessageCircle, Milestone, Route, type LucideIcon } from 'lucide-react';
import { MiniMap } from '@/components/MiniMap';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { AREA_CITY, AREA_ORDER, areaPath } from '@/config/areas';
import type { CoverageId, Dictionary } from '@/i18n/types';

/**
 * Place names are proper nouns and stay identical in both languages, so the
 * city lists live here instead of in the dictionaries. Only the area headings
 * are translated (`dict.coverage.areas`).
 */
const AREAS: readonly { id: CoverageId; icon: LucideIcon; cities: readonly string[] }[] = [
  {
    id: 'semarang',
    icon: MapPin,
    cities: [
      'Semarang Tengah',
      'Semarang Timur',
      'Semarang Barat',
      'Semarang Utara',
      'Semarang Selatan',
      'Tembalang',
      'Banyumanik',
      'Ngaliyan',
      'Pedurungan',
      'Gunungpati',
      'Ungaran',
      'Mranggen',
      'Kaliwungu',
      'Kendal',
      'Demak',
    ],
  },
  {
    id: 'jateng',
    icon: Route,
    cities: ['Solo', 'Yogyakarta', 'Magelang', 'Salatiga', 'Kudus', 'Pekalongan', 'Tegal'],
  },
  {
    id: 'antar',
    icon: Milestone,
    cities: ['Jabodetabek', 'Bandung', 'Surabaya', 'Malang'],
  },
];

/** The five cities that own a local page. */
const CITY_TO_AREA = new Map(AREA_ORDER.map((id) => [AREA_CITY[id], id] as const));

export function CoverageSection({ dict }: { dict: Dictionary }) {
  const copy = dict.coverage;

  return (
    <section
      id="area-layanan"
      aria-labelledby="area-title"
      className="scroll-mt-24 bg-navy-900 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="area-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          tone="dark"
          className="mb-14"
        />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {AREAS.map(({ id, icon: Icon, cities }) => (
            <li key={id} className="rounded-2xl border border-navy-700 bg-navy-800/60 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">{copy.areas[id].title}</h3>
                  <p className="text-xs text-slate-400">{copy.areas[id].subtitle}</p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-1.5">
                {cities.map((city) => {
                  const areaId = CITY_TO_AREA.get(city);
                  const href = areaId && dict.locale === 'id' ? areaPath(areaId) : null;

                  return (
                    <li
                      key={city}
                      className="rounded-full border border-navy-700 bg-navy-900/60 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {href ? (
                        <Link
                          href={href}
                          className="transition-colors hover:text-emerald-300"
                        >
                          {city}
                        </Link>
                      ) : (
                        city
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MiniMap dict={dict} />
          </div>

          <div className="flex flex-col justify-center gap-5 rounded-2xl border border-navy-700 bg-navy-800/60 p-6 lg:col-span-5">
            <div>
              <p className="text-lg font-extrabold text-white">{copy.fallbackTitle}</p>
              <p className="mt-1 text-sm text-slate-300">{copy.fallbackDescription}</p>
            </div>
            <WhatsAppButton
              sourceSection="coverage_cta"
              message={dict.wa.coverage}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span>{dict.cta.askRoute}</span>
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
