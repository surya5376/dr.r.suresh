import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return {
    // Everything is open except the internal style guide, which is for review only.
    rules: { userAgent: "*", allow: "/", disallow: "/styleguide" },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
