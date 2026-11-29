import { About } from "@/components/About";
import { JsonLd } from "@/components/JsonLd";
import { seo } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { aboutJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/about", ...seo.about });

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <JsonLd data={aboutJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: seo.about.title, path: "/about" }])} />
      <About />
    </main>
  );
}
