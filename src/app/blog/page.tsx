import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { formatPostDate, readingMinutes, visiblePosts } from "@/lib/blog";
import { blog, fill, seo, siteIndexable, text } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { reviewMode, pendingOutline } from "@/lib/review";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// The blog is not launched: kept out of search and the sitemap. Links are followed once the site is
// indexable, so published posts can still be found.
export const metadata: Metadata = {
  ...pageMetadata({ path: "/blog", ...seo.blog }),
  robots: { index: false, follow: siteIndexable },
};

export default function BlogPage() {
  return (
    <main id="main" tabIndex={-1} className="pb-(--section-y) focus:outline-none">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.blog.title, path: "/blog" }])} />
      <PageIntro title={blog.heading} intro={text(blog.intro)} />
      <Container className="mt-6">
        {visiblePosts.length > 0 ? (
          <ul className="border-b border-ink/15">
            {visiblePosts.map((post) => (
              <li key={post.slug} className="border-t border-ink/15 py-4">
                <article className={reviewMode && !post.published ? pendingOutline : ""}>
                  <p className="text-small text-ink/75">
                    {formatPostDate(post.date)} · {fill(blog.readingTime, { minutes: readingMinutes(post) })}
                    {reviewMode && !post.published && ` · ${blog.unpublishedBadge}`}
                  </p>
                  <h2 className="mt-1 text-h3 font-medium">
                    <Link href={`/blog/${post.slug}`} className="relative underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] hover:underline">
                      {text(post.title)}
                    </Link>
                  </h2>
                  <p className="mt-1 max-w-measure">{text(post.excerpt)}</p>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl bg-teal-soft p-4 text-center md:p-5">{blog.empty}</p>
        )}
      </Container>
    </main>
  );
}
