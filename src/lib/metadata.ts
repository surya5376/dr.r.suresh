import type { Metadata } from "next";
import { shareDefaults, site, text } from "@/lib/content";

// A page's own openGraph and twitter blocks replace the ones inherited from the root, so every page
// carries the full set: site name, card type and the share image (public/share.jpg) from shareDefaults.

/**
 * Canonical plus hreflang for a page. The site is in one language, Indian English, so en-IN and
 * x-default both point at the page itself. Absolute via metadataBase.
 */
export function pageAlternates(path: string): NonNullable<Metadata["alternates"]> {
  return { canonical: path, languages: { "en-IN": path, "x-default": path } };
}

/**
 * Title, description, canonical address and sharing text for a page. og:title matches the page's
 * <title> ("Page · clinic name"); og:url is the canonical. Both come out absolute via metadataBase.
 */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string | readonly string[] }): Metadata {
  const summary = text(description);
  const shareTitle = `${title} · ${site.clinicName}`;
  return {
    title,
    description: summary,
    alternates: pageAlternates(path),
    openGraph: { ...shareDefaults.openGraph, title: shareTitle, description: summary, url: path },
    twitter: { ...shareDefaults.twitter, title: shareTitle, description: summary },
  };
}
