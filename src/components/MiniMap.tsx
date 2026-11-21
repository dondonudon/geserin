'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight, MapPinned } from 'lucide-react';
import { site } from '@/config/site';
import type { Dictionary } from '@/i18n/types';
import { mapsEmbedUrl } from '@/lib/maps';

/**
 * Click-to-load Google Maps embed.
 *
 * The iframe is not mounted until the visitor asks for it: a Maps embed pulls
 * ~1 MB of map tiles and sets third-party cookies, which is a poor trade on a
 * page whose job is a WhatsApp conversion. The poster is a real button, so the
 * map is one tap away and keyboard users reach it too.
 *
 * The poster prints the same postal address the profile publishes, which keeps
 * the visible NAP data consistent with the JSON-LD and the Google listing.
 */
export function MiniMap({ dict }: { dict: Dictionary }) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const copy = dict.coverage;
  const { street, locality, postalCode } = site.maps.address;

  // The button unmounts once the map replaces it; move focus to the frame so
  // keyboard users are not dropped back to the top of the document.
  useEffect(() => {
    if (loaded) frameRef.current?.focus({ preventScroll: true });
  }, [loaded]);

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-700 bg-navy-800/60">
      <div className="relative h-[340px] w-full sm:h-[380px] lg:h-[420px]">
        {loaded ? (
          <iframe
            ref={frameRef}
            src={mapsEmbedUrl(dict.locale)}
            title={copy.mapFrameTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,#475569_1px,transparent_1px),linear-gradient(to_bottom,#475569_1px,transparent_1px)] [background-size:32px_32px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(16,185,129,0.14),transparent_70%)]"
            />
            <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <MapPinned aria-hidden="true" className="h-6 w-6" />
              </span>
              <p className="text-sm font-extrabold text-white">{copy.mapTitle}</p>
              <p className="max-w-xs text-[11px] leading-relaxed text-slate-400">
                {street}, {locality} {postalCode}
              </p>
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-navy-900 transition-colors hover:bg-slate-100"
              >
                {copy.mapCta}
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              <p className="text-[11px] text-slate-500">{copy.mapNote}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
