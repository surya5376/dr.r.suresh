"use client"; // Error boundaries must be Client Components.

import errors from "@content/errors.json";
import Link from "next/link";
import { useEffect } from "react";
import "./globals.css";

/**
 * Shown only when the root layout itself fails. It replaces the layout, so it brings its own <html>,
 * <body> and styles. The site fonts are not loaded; the serif and sans fallbacks in globals.css take over.
 * The link renders as a plain <a>, so it still works if the app's scripts are what failed.
 *
 * Title: metadata exports are not supported here, and a <title> element would sit beside the failed
 * page's title (two titles). Setting document.title reuses that one element, or creates it if missing.
 */
export default function GlobalError() {
  const copy = errors.error;

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  return (
    <html lang="en-IN">
      <body>
        <main id="main" className="mx-auto w-full max-w-page px-3 py-8 md:py-12">
          <h1 className="text-h1">{copy.heading}</h1>
          <p className="mt-3 max-w-measure text-lead text-ink/80">{copy.body}</p>
          <Link
            href="/"
            className="mt-5 inline-flex min-h-7 items-center justify-center rounded-md bg-teal px-3 py-1.5 text-[1.125rem] leading-tight font-medium text-white hover:bg-teal-deep"
          >
            {copy.home}
          </Link>
        </main>
      </body>
    </html>
  );
}
