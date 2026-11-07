import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/content";

const routes = ["/services", "/why-us", "/gallery", "/blog", "/about", "/book"];

// Only pages meant for search. The style guide and the placeholder privacy and terms pages are
// marked noindex, so they stay out until they have real content.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return [
    { url: `${url}/`, changeFrequency: "monthly", priority: 1 },
    ...routes.map((path) => ({ url: `${url}${path}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...publishedPosts.map((post) => ({ url: `${url}/blog/${post.slug}`, lastModified: post.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
