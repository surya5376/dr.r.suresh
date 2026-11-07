"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  /** Fade up once on entry. Turn off for the first section on a page so it paints straight away. */
  reveal?: boolean;
  /** A thin band: 40px top and bottom on phones, 48px from tablets up. */
  band?: boolean;
  /**
   * A hairline across the content width at the top edge, halfway between this section and the one
   * before. Part of the section, so it fades in with it and disappears if the section is not shown.
   */
  divider?: boolean;
};

// Same width as the content (1200px, or the screen less its 24px side margins), centred.
const dividerLine =
  "relative before:absolute before:top-0 before:left-1/2 before:h-px before:w-[min(75rem,calc(100%-3rem))] before:-translate-x-1/2 before:bg-ink/15";

/** A page section with the standard vertical rhythm, set by --section-y in globals.css. */
export function Section({ children, className = "", reveal = true, band = false, divider = false, ...rest }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(!reveal);

  useEffect(() => {
    const el = ref.current;
    if (shown || !el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <section
      ref={ref}
      data-reveal={reveal ? (shown ? "in" : "pending") : undefined}
      className={`${band ? "py-5 md:py-6" : "py-(--section-y)"} ${divider ? dividerLine : ""} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
