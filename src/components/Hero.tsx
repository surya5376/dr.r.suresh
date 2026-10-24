import Image from "next/image";
import { AirwaysMotif } from "@/components/AirwaysMotif";
import { Button } from "@/components/Button";
import { Container, Grid } from "@/components/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { hero, isPlaceholder, phoneHref, site, text, whatsappHref } from "@/lib/content";

// Until the clinic supplies its numbers: booking leads to the booking form, calling to the Visit section.
const BOOK_FALLBACK = "/#book";
const CALL_FALLBACK = "/#visit";

function Portrait() {
  const photo = isPlaceholder(site.doctor.photo) ? null : site.doctor.photo;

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
            preload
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

export function Hero() {
  const whatsapp = whatsappHref(hero.actions.whatsappMessage);
  const book = whatsapp ?? BOOK_FALLBACK;
  const call = phoneHref() ?? CALL_FALLBACK;

  return (
    // The first thing on the page: no fade-up, so it paints straight away.
    // 48px above the portrait card; the text is centred against it. Standard section spacing below.
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-6 pb-(--section-y)">
      <AirwaysMotif className="pointer-events-none absolute -bottom-6 -left-6 w-[260px] text-sage opacity-[0.08] md:w-[400px]" />

      <Container className="relative">
        {/*
          Phones: words, photo, then actions, in reading order.
          Desktop: words and actions share columns 1–7, centred against the portrait card in 8–12,
          so neither side leaves a block of empty space below it.
        */}
        <Grid className="gap-y-5 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-y-0">
          {/* No right padding: at 64px the headline needs the full seven columns to sit on two lines. */}
          <div className="col-span-full lg:col-span-7 lg:row-start-2">
            <p className="text-[0.8125rem] leading-tight font-medium tracking-[0.14em] text-teal uppercase">
              {hero.eyebrow}
            </p>
            <h1 id="hero-title" className="mt-2 text-hero">
              {text(hero.headline)}
            </h1>
            {/* 23em of Inter is about 46 characters a line. */}
            <p className="mt-3 max-w-[23em] text-lead text-ink/80">{text(hero.subline)}</p>
          </div>

          {/* Capped on tablets so the photo does not push the buttons off the screen. */}
          <div className="col-span-full md:max-w-[26rem] lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:max-w-none lg:self-center">
            <Portrait />
          </div>

          <div className="col-span-full lg:col-span-7 lg:row-start-3 lg:mt-5">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button size="lg" href={book} className="w-full sm:w-auto">
                {whatsapp && <WhatsAppIcon className="size-2.5" />}
                {hero.actions.book}
              </Button>
              <Button size="lg" variant="outline" href={call} className="w-full sm:w-auto">
                <PhoneIcon className="size-2.5" />
                {hero.actions.call}
              </Button>
            </div>
            {/* 12px of margin reads as 16px: the small text's line height adds the rest. */}
            <p className="mt-1.5 text-small text-ink/75">{text(hero.reassurance)}</p>
          </div>
        </Grid>
      </Container>
    </section>
  );
}
