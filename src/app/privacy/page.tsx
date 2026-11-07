import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { privacy, seo } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Placeholder until the clinic supplies its privacy notice. Kept out of search results meanwhile.
export const metadata: Metadata = {
  ...pageMetadata({ path: "/privacy", title: privacy.title, description: seo.privacy.description }),
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: privacy.title, path: "/privacy" }])} />
      <PlaceholderPage title={privacy.title} body={privacy.body} back={privacy.back} />
    </>
  );
}
