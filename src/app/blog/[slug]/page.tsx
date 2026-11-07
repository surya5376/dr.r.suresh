import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { findPost, formatPostDate, postIsDraft, postSlugs, readingMinutes } from "@/lib/blog";
import { blog, fill, seo, text } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { pendingOutline, reviewMode } from "@/lib/review";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

// Every post is listed, published or not: an unpublished one reaches notFound() below during the
// build, so the live site answers with a true 404. Cache Components fails the build on an empty
// list, so an empty folder falls back to a stand-in that renders the 404 page too.
export function generateStaticParams() {
  return (postSlugs.length > 0 ? postSlugs : ["no-posts-yet"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return {
    ...pageMetadata({ path: `/blog/${slug}`, title: text(post.title), description: post.description }),
    // Only reachable in review mode while unpublished. Never for search.
    ...(post.published ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const path = `/blog/${slug}`;
  const title = text(post.title);
  const pendingBadge = reviewMode && (!post.published || postIsDraft(post));

  return (
    <main id="main" tabIndex={-1} className="py-6 focus:outline-none md:py-8">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.blog.title, path: "/blog" }, { name: title, path }])} />
      {post.published && <JsonLd data={blogPostingJsonLd({ path, title, description: text(post.description), date: post.date })} />}
      <Container>
        <article className="mx-auto max-w-measure">
          {pendingBadge && (
            <p className={`mb-3 text-small ${pendingOutline}`}>
              {[!post.published && blog.unpublishedBadge, postIsDraft(post) && blog.draftBadge].filter(Boolean).join(" · ")}
            </p>
          )}
          <h1 className="text-h1">{title}</h1>
          <p className="mt-2 text-small text-ink/75">
            {formatPostDate(post.date)} · {fill(blog.readingTime, { minutes: readingMinutes(post) })}
          </p>
          <div className="mt-5 space-y-3">
            {post.body.map((block, i) =>
              Array.isArray(block) ? (
                <p key={i}>{text(block)}</p>
              ) : (
                <h2 key={i} className="pt-2 text-h3 font-medium">
                  {text(block.heading)}
                </h2>
              ),
            )}
          </div>
          <Button variant="text" href="/blog" className="mt-6 min-h-6">
            <ArrowRightIcon className="size-2 rotate-180" />
            {blog.back}
          </Button>
        </article>
      </Container>
    </main>
  );
}
