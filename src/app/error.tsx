"use client"; // Error boundaries must be Client Components.

import errors from "@content/errors.json";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

/**
 * Shown when a page fails while rendering. The header, footer and the page's own <title> stay in place
 * (they come from the root layout), so this adds no title of its own.
 * Imports its words straight from the JSON, so the client bundle carries only this file's copy.
 */
export default function ErrorPage() {
  const copy = errors.error;

  return (
    <main id="main" tabIndex={-1} className="py-8 focus:outline-none md:py-12">
      <Container>
        <h1 className="text-h1">{copy.heading}</h1>
        <p className="mt-3 max-w-measure text-lead text-ink/80">{copy.body}</p>
        <Button variant="secondary" size="lg" href="/" className="mt-5 w-full sm:w-auto">
          {copy.home}
        </Button>
      </Container>
    </main>
  );
}
