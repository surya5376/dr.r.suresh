import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { gallery, seo, text } from "@/lib/content";
import { gallerySlots } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/gallery", ...seo.gallery });

export default function GalleryPage() {
  return (
    <main id="main" tabIndex={-1} className="pb-(--section-y) focus:outline-none">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.gallery.title, path: "/gallery" }])} />
      <PageIntro title={gallery.heading} intro={text(gallery.intro)} />
      <Container className="mt-6">
        <GalleryGrid items={gallerySlots()} />
      </Container>
    </main>
  );
}
