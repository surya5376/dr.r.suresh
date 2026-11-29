import type { MetadataRoute } from "next";
import { siteIndexable, siteUrl } from "@/lib/content";

/**
 * AI crawlers named explicitly, so the clinic's choice is on record. A crawler that finds its own group
 * follows only that group, so each one repeats the open rule.
 *   GPTBot, OAI-SearchBot, ChatGPT-User: OpenAI (training, ChatGPT search, user-requested fetches)
 *   ClaudeBot: Anthropic. PerplexityBot: Perplexity search.
 *   Google-Extended, Applebot-Extended: whether Google and Apple may use pages for their AI models.
 *     They do not crawl; ordinary Google and Apple search is unaffected either way.
 * To opt a crawler out later, change its rule to disallow: "/".
 */
const aiCrawlers = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    // Always open: before launch, crawlers must be able to fetch pages to see their noindex tag.
    // The style guide is a 404 in production, so it needs no rule here.
    rules: [{ userAgent: "*", allow: "/" }, ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/" }))],
    // No sitemap until launch (site.json → SITE_INDEXABLE); the line appears once it is true.
    ...(siteIndexable ? { sitemap: `${siteUrl()}/sitemap.xml` } : {}),
  };
}
