import Image from "next/image";
import { doctorPhoto, hero, site } from "@/lib/content";

/**
 * The doctor's portrait card, on the hero and /about only. Shows the placeholder while
 * site.json → DOCTOR_PHOTO_ENABLED is off.
 */
export function DoctorPortrait({ preload = false }: { preload?: boolean }) {
  const photo = doctorPhoto();

  return (
    // A framed portrait card: an even teal-soft mat around the photo, with the name and designation
    // set beneath it. Square on phones; 4:3 on desktop so the card is about as tall as the text beside it.
    <figure className="rounded-[24px] bg-teal-soft p-1.5 lg:ml-auto">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-paper lg:aspect-[4/3]">
        {photo ? (
          <Image
            src={photo}
            alt={hero.portrait.alt}
            fill
            preload={preload}
            sizes="(width >= 64rem) 462px, calc(100vw - 72px)"
            className="object-cover"
            // Keeps the face in the upper third at every crop.
            style={{ objectPosition: hero.portrait.focus }}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 border border-dashed border-teal/30 bg-sage/20 p-3 text-center">
            <svg viewBox="0 0 96 96" aria-hidden="true" className="w-12 text-teal/40" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="48" cy="34" r="16" />
              <path d="M16 88c2-20 15-32 32-32s30 12 32 32" strokeLinecap="round" />
            </svg>
            <p className="text-small text-ink/75">{hero.portrait.placeholder}</p>
          </div>
        )}
      </div>
      {/* The name in the serif, the designation in small spaced capitals, so the two read apart. */}
      <figcaption className="px-1.5 pt-2 pb-1">
        <p className="font-serif text-[1.5rem] leading-tight font-medium text-ink">{hero.portrait.name}</p>
        <p className="mt-1 text-[0.8125rem] leading-snug font-medium tracking-[0.08em] text-teal uppercase">
          {hero.portrait.designation} · {site.doctor.qualifications}
        </p>
      </figcaption>
    </figure>
  );
}
