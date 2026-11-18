import { Container } from "@/components/Container";
import { InfoImage, imageOf } from "@/components/InfoImage";
import { Section } from "@/components/Section";
import { confirm, services, text } from "@/lib/content";
import { reviewMode, reviewOutline, shows } from "@/lib/review";

type Service = (typeof services.items)[number] & { test?: string };

/**
 * The services as cards. A test or piece of equipment stays off the live site until the clinic
 * confirms it offers it; review mode shows it outlined.
 */
export function ServiceList() {
  return (
    <Section reveal={false} className="pt-6 md:pt-8" aria-label={services.heading}>
      <Container>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {(services.items as Service[]).map((item) => {
            const test = item.test ? confirm(item.test) : null;
            // A description marked [CONFIRM] still shows; review mode outlines it.
            const body = confirm(item.text);
            return (
              <li key={item.id} id={`service-${item.id}`} className="scroll-mt-11 rounded-xl border border-sand p-3 md:p-4">
                <InfoImage image={imageOf(item)} className="mb-3" />
                <h2 className="text-h3 font-medium">{item.name}</h2>
                <div className={`mt-2 ${reviewOutline(body.pending)}`}>
                  <p>{text(item.text)}</p>
                  {reviewMode && body.pending && <p className="mt-0.5 text-[0.75rem] text-ink/75">{services.pendingNote}</p>}
                </div>
                {test && shows(!test.pending) && (
                  <div className={`mt-2 ${reviewOutline(test.pending)}`}>
                    <p className="text-small text-ink/80">{test.text}</p>
                    {reviewMode && test.pending && <p className="mt-0.5 text-[0.75rem] text-ink/75">{services.pendingNote}</p>}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
