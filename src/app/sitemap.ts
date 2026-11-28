import type { MetadataRoute } from "next";
import { notFound } from "next/navigation";
import { siteIndexable, siteUrl } from "@/lib/content";

const routes = ["/services", "/why-us", "/gallery", "/about", "/book"];

// Only pages meant for search. Left out: the blog and its posts (not launched; /blog is noindex),
// the style guide (development only) and the placeholder privacy and terms pages (noindex until ready).
// Before launch (site.json → SITE_INDEXABLE false) there is no sitemap: /sitemap.xml is a 404.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIndexable) notFound();

  const url = siteUrl();
  return [
    { url: `${url}/`, changeFrequency: "monthly", priority: 1 },
    ...routes.map((path) => ({ url: `${url}${path}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
