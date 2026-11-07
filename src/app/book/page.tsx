import { Booking } from "@/components/Booking";
import { JsonLd } from "@/components/JsonLd";
import { seo } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/book", ...seo.book });

export default function BookPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.book.title, path: "/book" }])} />
      <Booking />
    </main>
  );
}
