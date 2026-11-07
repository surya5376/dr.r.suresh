import type { Metadata } from "next";
import { seo, shareDefaults, site, text } from "@/lib/content";

// A page's own openGraph and twitter blocks replace the ones inherited from the root, share image
// included, so every page names the clinic card (src/app/opengraph-image.tsx) itself.
const shareCard = { width: 1200, height: 630, alt: seo.shareImage.alt };

/** Title, description, canonical address and sharing text for a page. The canonical comes out absolute via metadataBase. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string | readonly string[] }): Metadata {
  const summary = text(description);
  const shareTitle = `${title} · ${site.clinicName}`;
  return {
    title,
    description: summary,
    alternates: { canonical: path },
    openGraph: { ...shareDefaults.openGraph, title: shareTitle, description: summary, url: path, images: [{ url: "/opengraph-image", ...shareCard }] },
    twitter: { ...shareDefaults.twitter, title: shareTitle, description: summary, images: [{ url: "/twitter-image", ...shareCard }] },
  };
}
