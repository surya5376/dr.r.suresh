import { ExternalLinkIcon } from "@/components/icons";

type MapEmbedProps = {
  src: string;
  title: string;
  /** Google Maps for the clinic, opened in a new tab. Shown under the map. */
  openHref: string;
  openLabel: string;
  /** Screen-reader text for the new tab, e.g. "(opens Google Maps in a new tab)". */
  newTab: string;
};

/**
 * Google Maps showing the clinic, loaded with the page. Lazy loading waits until the visitor scrolls
 * near it, so it does not slow the top of the page.
 */
export function MapEmbed({ src, title, openHref, openLabel, newTab }: MapEmbedProps) {
  return (
    <div>
      {/* 4:3 on phones, 16:10 on desktop. The map is absolutely placed, so the minimum height keeps the
          box open in browsers without aspect-ratio (Safari before 15). */}
      <div className="relative aspect-[4/3] min-h-[15rem] w-full overflow-hidden rounded-[20px] bg-teal-soft lg:aspect-[16/10]">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>

      <a
        href={openHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex min-h-[44px] items-center gap-1 font-medium text-teal underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        {openLabel}
        <ExternalLinkIcon className="size-2" />
        <span className="sr-only"> {newTab}</span>
      </a>
    </div>
  );
}
