import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { fill, hasPlaceholder, phoneDisplay, type privacy, site, text } from "@/lib/content";
import { pendingOutline, reviewMode } from "@/lib/review";

/** The privacy notice and the terms of use share one shape (content/privacy.json, content/terms.json). */
export type LegalDoc = typeof privacy;

/** {address} and {phone} in the copy come from site.json, so the pages never disagree with the footer. */
const values = { address: site.address.lines.join(", "), phone: phoneDisplay };

/** A line as visitors read it: review markers removed, {address} and {phone} filled in. */
const render = (copy: string) => fill(text(copy), values);

function allLines(doc: LegalDoc): string[] {
  return [doc.intro, doc.updated, ...doc.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])])];
}

/**
 * Ready to publish once no line still holds a [PLACEHOLDER] such as [GRIEVANCE_EMAIL]. Until then the
 * live site shows the "being prepared" message instead, so a half-finished notice is never published.
 */
export function legalReady(doc: LegalDoc): boolean {
  return !allLines(doc).some((line) => hasPlaceholder(render(line)));
}

/** In review mode, lines still waiting for a detail are outlined. */
const outline = (copy: string) => (reviewMode && hasPlaceholder(render(copy)) ? pendingOutline : "");

export function LegalPage({ doc, id }: { doc: LegalDoc; id: string }) {
  const ready = legalReady(doc);
  if (!ready && !reviewMode) return <PlaceholderPage title={doc.title} body={doc.pending} back={doc.back} />;

  return (
    <main id="main" tabIndex={-1} className="py-8 focus:outline-none md:py-12">
      <Container>
        <h1 className="text-h1">{doc.title}</h1>
        {!ready && <p className={`mt-3 max-w-measure text-small text-ink/80 ${pendingOutline}`}>{doc.reviewNote}</p>}
        <p className="mt-3 max-w-measure text-ink/80">{render(doc.intro)}</p>

        <div className="mt-6 max-w-measure space-y-5">
          {doc.sections.map((section, i) => (
            <section key={i} aria-labelledby={`${id}-${i}`}>
              <h2 id={`${id}-${i}`} className="text-h3 font-medium">
                {render(section.heading)}
              </h2>
              {section.paragraphs.map((p, j) => (
                <p key={j} className={`mt-2 ${outline(p)}`}>
                  {render(p)}
                </p>
              ))}
              {section.list && (
                <ul className="mt-2 space-y-1.5">
                  {section.list.map((item, j) => (
                    <li key={j} className={`flex gap-1.5 ${outline(item)}`}>
                      <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-sage" />
                      <span>{render(item)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <p className={`mt-6 text-small text-ink/75 ${outline(doc.updated)}`}>{render(doc.updated)}</p>
        <Button variant="text" href="/" className="mt-4">
          {doc.back}
        </Button>
      </Container>
    </main>
  );
}
