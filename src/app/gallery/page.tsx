import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { gallery, seo, text } from "@/lib/content";
import { MIN_GALLERY_PHOTOS, gallerySlots } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { reviewMode } from "@/lib/review";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/gallery", ...seo.gallery });

export default function GalleryPage() {
  const slots = gallerySlots();
  // Too few photos reads as unfinished, so the live site waits for at least three. Review mode shows the slots.
  const ready = slots.filter((slot) => slot.src !== null).length >= MIN_GALLERY_PHOTOS;

  return (
    <main id="main" tabIndex={-1} className="pb-(--section-y) focus:outline-none">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.gallery.title, path: "/gallery" }])} />
      <PageIntro title={gallery.heading} intro={text(gallery.intro)} />
      <Container className="mt-6">
        {ready || reviewMode ? (
          <GalleryGrid items={slots} />
        ) : (
          <p className="rounded-xl bg-teal-soft p-4 text-center md:p-5">{gallery.empty}</p>
        )}
      </Container>
    </main>
  );
}
