import Image from "next/image";
import { ImageIcon } from "@/components/icons";
import { gallery } from "@/lib/content";
import type { GallerySlot } from "@/lib/gallery";
import { pendingOutline, reviewMode } from "@/lib/review";

/**
 * Clinic photos with captions: one column on phones, two on tablets, three on desktop.
 * A slot with no photo yet keeps its place with a "coming soon" box; review mode also names the file to add.
 */
export function GalleryGrid({ items, className = "" }: { items: GallerySlot[]; className?: string }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((item) => (
        <li key={item.file}>
          <figure>
            {item.src ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-teal-soft">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(width >= 64rem) 384px, (width >= 40rem) calc(50vw - 36px), calc(100vw - 48px)"
                  className="object-cover"
                />
              </div>
            ) : (
              <div
                className={`flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-teal/30 bg-teal-soft p-3 text-center text-ink/70 ${reviewMode ? pendingOutline : ""}`}
              >
                <ImageIcon className="size-5 text-teal/60" />
                <span className="text-small">{gallery.placeholder}</span>
                {reviewMode && <code className="text-small break-all">public/gallery/{item.file}.jpg</code>}
              </div>
            )}
            {item.caption && <figcaption className="mt-1 text-small text-ink/80">{item.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
