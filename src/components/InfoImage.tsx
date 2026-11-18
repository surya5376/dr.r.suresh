import Image from "next/image";
import { ImageIcon } from "@/components/icons";
import { text } from "@/lib/content";
import { pendingOutline, reviewMode } from "@/lib/review";

/**
 * An infographic in content: the file name in public/services and its alt text. With "hold", the
 * image stays off the live site and its file waits in assets/services-held. Every file is exported
 * at 1536×864 (16:9), so all of them fill the same frame without cropping or bars.
 */
export type InfoImageEntry = { file: string; alt: string; hold?: string };

/** Reads the optional "image" field from a content item. */
export function imageOf(item: object): InfoImageEntry | undefined {
  return (item as { image?: InfoImageEntry }).image;
}

/**
 * The infographic at the top of a card. Infographics carry small text, so the picture links to the
 * full-size file, which opens in a new tab where it can be zoomed. The link sits above the card's
 * own stretched link. A held image shows nothing on the live site, and its reason in review mode.
 */
export function InfoImage({ image, className = "" }: { image?: InfoImageEntry; className?: string }) {
  if (!image) return null;

  if (image.hold) {
    if (!reviewMode) return null;
    return (
      <div
        className={`flex aspect-video flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-teal/30 bg-teal-soft p-3 text-center text-small text-ink/75 ${pendingOutline} ${className}`}
      >
        <ImageIcon className="size-4 text-teal/60" />
        <span>{image.hold}</span>
        <code className="break-all text-[0.75rem]">assets/services-held/{image.file}</code>
      </div>
    );
  }

  const src = `/services/${image.file}`;
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener"
      className={`relative z-10 block aspect-video overflow-hidden rounded-lg border border-sand bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${className}`}
    >
      <Image
        src={src}
        alt={text(image.alt)}
        fill
        sizes="(width >= 64rem) 340px, (width >= 48rem) calc(50vw - 80px), calc(100vw - 80px)"
        className="object-cover"
      />
      <span className="sr-only"> (opens the full-size image in a new tab)</span>
    </a>
  );
}
