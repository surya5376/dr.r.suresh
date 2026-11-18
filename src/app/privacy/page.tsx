import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage, legalReady } from "@/components/LegalPage";
import { privacy, seo } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Shows the "being prepared" message until every bracketed detail in content/privacy.json is filled,
// and stays out of search results until then.
export const metadata: Metadata = {
  ...pageMetadata({ path: "/privacy", title: privacy.title, description: seo.privacy.description }),
  ...(legalReady(privacy) ? {} : { robots: { index: false, follow: false } }),
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: privacy.title, path: "/privacy" }])} />
      <LegalPage doc={privacy} id="privacy" />
    </>
  );
}
