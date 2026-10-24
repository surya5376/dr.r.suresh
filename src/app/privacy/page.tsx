import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { privacy } from "@/lib/content";

// Placeholder until the clinic supplies its privacy notice. Kept out of search results meanwhile.
export const metadata: Metadata = {
  title: privacy.title,
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return <PlaceholderPage title={privacy.title} body={privacy.body} back={privacy.back} />;
}
