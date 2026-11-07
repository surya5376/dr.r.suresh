import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { seo, terms } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Placeholder until the clinic supplies its terms of use. Kept out of search results meanwhile.
export const metadata: Metadata = {
  ...pageMetadata({ path: "/terms", title: terms.title, description: seo.terms.description }),
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: terms.title, path: "/terms" }])} />
      <PlaceholderPage title={terms.title} body={terms.body} back={terms.back} />
    </>
  );
}
