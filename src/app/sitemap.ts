import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

// Only pages meant for search. The style guide and the placeholder privacy and terms pages are
// marked noindex, so they stay out until they have real content.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl()}/`, changeFrequency: "monthly", priority: 1 }];
}
