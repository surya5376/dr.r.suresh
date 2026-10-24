"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";

type MapEmbedProps = {
  src: string;
  title: string;
  note: string;
  loadLabel: string;
};

/** Abstract street lines for the placeholder. Deliberately not a map: no pin, no real streets. */
function StreetPattern() {
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full text-sage/50" fill="none" stroke="currentColor" strokeLinecap="round">
      <path strokeWidth={10} d="M-20 210C80 190 150 120 240 110s140 20 200 0" />
      <path strokeWidth={6} d="M90-10c10 90 0 170 30 320M300-10c-20 80-10 200 20 320" />
      <path strokeWidth={4} d="M-20 70h440M-20 260c120-20 250-10 440-30M200 120c-10 60 10 120 0 190" />
    </svg>
  );
}

/**
 * Google Maps behind a click. Until the visitor chooses to load it, nothing is requested from Google,
 * which protects their privacy and keeps the page light.
 */
export function MapEmbed({ src, title, note, loadLabel }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The button disappears when the map loads, so move keyboard focus to the map rather than losing it.
  useEffect(() => {
    if (loaded) frame.current?.focus();
  }, [loaded]);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-teal-soft lg:aspect-[16/10]">
      {loaded ? (
        <iframe
          ref={frame}
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-3">
          <StreetPattern />
          <div className="relative flex max-w-[22rem] flex-col items-center gap-2 rounded-xl bg-paper/95 p-3 text-center md:p-4">
            <p className="text-small text-ink/80">{note}</p>
            <Button variant="secondary" onClick={() => setLoaded(true)}>
              {loadLabel}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
