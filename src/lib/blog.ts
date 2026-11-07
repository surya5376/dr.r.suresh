// Blog posts, one JSON file each in content/blog/. The file name is the web address.
// Read from disk rather than imported, so an unpublished post is never bundled into the site.

import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { isDraft, text, withDoctor } from "@/lib/content";
import { reviewMode } from "@/lib/review";

/** A paragraph (its sentences) or a subheading. */
export type PostBlock = string[] | { heading: string };

export type Post = {
  slug: string;
  published: boolean;
  title: string;
  date: string;
  excerpt: string;
  description: string;
  body: PostBlock[];
};

const dir = join(process.cwd(), "content/blog");

const posts: Post[] = readdirSync(dir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => ({ ...withDoctor(JSON.parse(readFileSync(join(dir, file), "utf8"))), slug: basename(file, ".json") }) as Post)
  .sort((a, b) => b.date.localeCompare(a.date));

export const postSlugs = posts.map((post) => post.slug);

export const publishedPosts = posts.filter((post) => post.published);

/** Published posts; review mode lists the unpublished ones too, so their layout can be checked. */
export const visiblePosts = reviewMode ? posts : publishedPosts;

export function findPost(slug: string): Post | undefined {
  return visiblePosts.find((post) => post.slug === slug);
}

/** Minutes to read at about 200 words a minute, never less than one. */
export function readingMinutes(post: Post): number {
  const words = post.body
    .map((block) => text(Array.isArray(block) ? block : block.heading))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** True while any sentence of the post still awaits the doctor's approval. */
export function postIsDraft(post: Post): boolean {
  return post.body.some((block) => isDraft(Array.isArray(block) ? block : block.heading));
}

/** "2026-11-07" as "7 November 2026". */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
