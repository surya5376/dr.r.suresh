import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage, legalReady } from "@/components/LegalPage";
import { seo, terms } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Shows the "being prepared" message until every bracketed detail in content/terms.json is filled,
// and stays out of search results until then.
export const metadata: Metadata = {
  ...pageMetadata({ path: "/terms", title: terms.title, description: seo.terms.description }),
  ...(legalReady(terms) ? {} : { robots: { index: false, follow: false } }),
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: terms.title, path: "/terms" }])} />
      <LegalPage doc={terms} id="terms" />
    </>
  );
}
