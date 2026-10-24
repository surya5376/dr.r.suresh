import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { confirm, text, visitProcess } from "@/lib/content";
import { reviewMode, reviewOutline } from "@/lib/review";

export function VisitProcess() {
  const steps = visitProcess.steps
    .map((step) => {
      const title = confirm(step.title);
      const body = confirm(step.text);
      return { title: title.text, body: body.text, pending: title.pending || body.pending };
    })
    // Steps awaiting the clinic still show; review mode outlines them. Empty ones never show.
    .filter((step) => reviewMode || step.title !== "");

  if (steps.length === 0) return null;

  return (
    <Section divider id="visit-process" aria-labelledby="visit-process-title">
      <Container>
        <h2 id="visit-process-title" className="text-h2 font-medium">
          {visitProcess.heading}
        </h2>
        <p className="mt-2 max-w-measure text-ink/80">{text(visitProcess.intro)}</p>

        {/*
          Phones: a vertical sequence, numerals on the left joined by a line running down.
          Desktop: four columns, numerals joined by a line running across the gutters.
        */}
        <ol className="mt-6 grid lg:mt-8 lg:grid-cols-4 lg:gap-x-3">
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              // content-start keeps every numeral on one line when a longer step makes its column taller.
              <li
                key={step.title}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 lg:grid-cols-1 lg:content-start lg:gap-x-0"
              >
                <div aria-hidden className="flex flex-col items-center lg:flex-row lg:items-center">
                  <span className="font-serif text-display text-teal tabular-nums lining-nums">{i + 1}</span>
                  {!last && (
                    // An even 8px (phones) or 12px (desktop) of space at each end of the line.
                    <span className="my-1 w-px flex-1 bg-ink/20 lg:my-0 lg:-mr-1.5 lg:ml-1.5 lg:h-px lg:w-auto" />
                  )}
                </div>
                {/* The padding below a step carries the line down to the next numeral, so the outline sits inside it. */}
                <div className={`${last ? "" : "pb-6"} pt-1 lg:pt-2 lg:pr-2 lg:pb-0`}>
                  <div className={reviewOutline(step.pending)}>
                    <h3 className="text-h3 font-medium">{step.title}</h3>
                    <p className="mt-1 max-w-measure">{step.body}</p>
                    {reviewMode && step.pending && <p className="mt-1 text-[0.75rem] text-ink/75">{visitProcess.pendingNote}</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
