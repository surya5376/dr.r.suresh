import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { Section } from "@/components/Section";
import { confirm, fill, home, site, text, whatsappHref } from "@/lib/content";
import { galleryPhotos } from "@/lib/gallery";
import { reviewMode, reviewOutline, shows } from "@/lib/review";

/** A plain statement of fact, not an achievement. Only shown once the clinic confirms the figure. */
export function YearsBand() {
  const years = confirm(site.doctor.yearsInPractice);
  if (years.text === "" || !shows(!years.pending)) return null;

  return (
    <div className="bg-teal-soft">
      <Container className="py-3 text-center">
        <div className={`inline-block ${reviewOutline(years.pending)}`}>
          <p className="font-medium text-teal">{fill(home.yearsBand.label, { years: years.text })}</p>
          {reviewMode && years.pending && <p className="mt-0.5 text-[0.75rem] text-ink/75">{home.yearsBand.pendingNote}</p>}
        </div>
      </Container>
    </div>
  );
}

/** Mission and vision side by side from tablets up. The short version on the home page; /why-us adds the rest. */
export function MissionVision({ full = false }: { full?: boolean }) {
  return (
    <Section divider aria-label={`${home.mission.heading}, ${home.vision.heading}`}>
      <Container className="grid gap-6 md:grid-cols-2 md:gap-x-6">
        {[
          { id: "mission", ...home.mission },
          { id: "vision", ...home.vision },
        ].map((block) => (
          <div key={block.id} id={block.id} className="scroll-mt-11">
            <h2 className="text-h2 font-medium">{block.heading}</h2>
            <p className="mt-2 max-w-measure">{text(block.summary)}</p>
            {full && <p className="mt-2 max-w-measure">{text(block.full)}</p>}
          </div>
        ))}
      </Container>
    </Section>
  );
}

export function AboutTeaser() {
  const { heading, intro, button, href } = home.aboutTeaser;

  return (
    <Section divider aria-labelledby="about-teaser-title">
      <Container>
        <div className="flex flex-col gap-3 rounded-xl bg-teal-soft p-3 md:flex-row md:items-center md:justify-between md:gap-6 md:p-5">
          <div>
            <h2 id="about-teaser-title" className="text-h2 font-medium">
              {heading}
            </h2>
            <p className="mt-2 max-w-measure">{text(intro)}</p>
          </div>
          <Button variant="secondary" size="lg" href={href} className="w-full shrink-0 md:w-auto">
            {button}
          </Button>
        </div>
      </Container>
    </Section>
  );
}

// The section waits for at least this many photos; the home page shows no more than the most.
const PHOTOS_MIN = 3;
const PHOTOS_MAX = 6;

export function ClinicPhotos() {
  const photos = galleryPhotos();
  if (photos.length < PHOTOS_MIN) return null;
  const { heading, link, href } = home.clinicPhotos;

  return (
    <Section divider aria-labelledby="clinic-photos-title">
      <Container>
        <h2 id="clinic-photos-title" className="text-h2 font-medium">
          {heading}
        </h2>
        <GalleryGrid items={photos.slice(0, PHOTOS_MAX)} className="mt-6" />
        <Link
          href={href}
          className="mt-4 inline-flex min-h-6 items-center gap-1 font-medium text-teal underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {link}
          <ArrowRightIcon className="size-2" />
        </Link>
      </Container>
    </Section>
  );
}

/** Full-width teal band at the end of the home page, with the message already typed. */
export function WhatsAppBand() {
  const { heading, body, button, message } = home.whatsappBand;
  const href = whatsappHref(message) ?? "/#map";

  return (
    // Focus rings switch to paper so they stay visible on the teal.
    <Section id="whatsapp" aria-labelledby="whatsapp-title" className="scroll-mt-10 bg-teal text-paper [&_:focus-visible]:outline-paper">
      <Container className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <h2 id="whatsapp-title" className="text-h2 font-medium">
            {heading}
          </h2>
          <p className="mt-2 max-w-measure text-paper/90">{text(body)}</p>
        </div>
        <Button variant="inverse" size="lg" href={href} className="w-full shrink-0 md:w-auto">
          <WhatsAppIcon className="size-2.5" />
          {button}
        </Button>
      </Container>
    </Section>
  );
}
