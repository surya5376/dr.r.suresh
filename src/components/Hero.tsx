import { AirwaysMotif } from "@/components/AirwaysMotif";
import { Button } from "@/components/Button";
import { Container, Grid } from "@/components/Container";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { hero, phoneHref, text, whatsappHref } from "@/lib/content";

// Until the clinic supplies its numbers: booking leads to the booking form, calling to the map section.
const BOOK_FALLBACK = "/book";
const CALL_FALLBACK = "/#map";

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
            <DoctorPortrait preload />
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
