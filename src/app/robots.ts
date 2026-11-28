import type { MetadataRoute } from "next";
import { siteIndexable, siteUrl } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return {
    // Always open: before launch, crawlers must be able to fetch pages to see their noindex tag.
    // The style guide is a 404 in production, so it needs no rule here.
    rules: { userAgent: "*", allow: "/" },
    // No sitemap until launch (site.json → SITE_INDEXABLE).
    ...(siteIndexable ? { sitemap: `${siteUrl()}/sitemap.xml` } : {}),
  };
}
