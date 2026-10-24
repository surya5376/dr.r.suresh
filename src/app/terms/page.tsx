import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { terms } from "@/lib/content";

// Placeholder until the clinic supplies its terms of use. Kept out of search results meanwhile.
export const metadata: Metadata = {
  title: terms.title,
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return <PlaceholderPage title={terms.title} body={terms.body} back={terms.back} />;
}
