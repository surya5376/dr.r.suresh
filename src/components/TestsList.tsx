import { Container } from "@/components/Container";
import { InfoImage, imageOf } from "@/components/InfoImage";
import { Section } from "@/components/Section";
import { confirm, services, text } from "@/lib/content";
import { reviewMode, reviewOutline, shows } from "@/lib/review";

/**
 * Tests and procedures on /services. An item stays off the live site until the clinic confirms
 * it offers or arranges it; review mode shows it outlined. With nothing confirmed, the section
 * does not render at all.
 */
export function TestsList() {
  const items = services.tests.items
    .map((item) => ({ ...item, body: confirm(item.text) }))
    .filter((item) => shows(!item.body.pending));

  if (items.length === 0) return null;

  return (
    <Section divider id="tests" aria-labelledby="tests-title">
      <Container>
        <h2 id="tests-title" className="text-h2 font-medium">
          {text(services.tests.heading)}
        </h2>
        <p className="mt-2 max-w-measure text-ink/80">{text(services.tests.intro)}</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} id={`test-${item.id}`} className="scroll-mt-11 rounded-xl border border-sand p-3 md:p-4">
              <div className={reviewOutline(item.body.pending)}>
                <InfoImage image={imageOf(item)} className="mb-3" />
                <h3 className="text-h3 font-medium">{item.name}</h3>
                <p className="mt-2">{item.body.text}</p>
                {reviewMode && item.body.pending && (
                  <p className="mt-0.5 text-[0.75rem] text-ink/75">{services.pendingNote}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
