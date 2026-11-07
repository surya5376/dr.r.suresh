import Link from "next/link";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/icons";
import { Section } from "@/components/Section";
import { conditions, text } from "@/lib/content";

type Condition = (typeof conditions.items)[number];

/** The Questions section reads ?reason=<id> to pre-select why the patient is writing. */
const askHref = (id?: string) => (id ? `/services?reason=${id}#questions` : "/services#questions");

const linkClass =
  "inline-flex items-center gap-1 self-start font-medium text-teal underline decoration-1 underline-offset-4 hover:decoration-2";

function Signs({ item }: { item: Condition }) {
  return (
    <div>
      <p className="text-small font-medium text-teal">{conditions.signsLabel}</p>
      <ul className="mt-1 space-y-1">
        {item.signs.map((sign, i) => (
          <li key={i} className="flex gap-1.5">
            <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-sage" />
            <span>{text(sign)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConditionCard({ item, index, feature }: { item: Condition; index: number; feature: boolean }) {
  const titleId = `condition-${item.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className={[
        "relative flex flex-col rounded-xl border border-sand bg-paper",
        // The whole card is the link's target, so it lifts on hover, and on keyboard focus too.
        "motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out",
        "motion-safe:hover:-translate-y-0.5 motion-safe:has-[a:focus-visible]:-translate-y-0.5",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-teal",
        // 32px padding from tablets up (24px on phones); grid rows stretch, so cards in a row share a height.
        "p-3 md:p-4",
        // The feature card takes a full row on desktop, so it is only as tall as its own content.
        feature ? "md:col-span-2 lg:col-span-3" : "",
      ].join(" ")}
    >
      {/* Desktop feature card: explanation on the left, signs on the right. */}
      <div className={feature ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-8" : ""}>
        <div>
          <p className="text-small font-medium text-teal tabular-nums">{String(index + 1).padStart(2, "0")}</p>
          <h3 id={titleId} className={`mt-1 scroll-mt-11 font-medium ${feature ? "text-h2" : "text-h3"}`}>
            {item.name}
          </h3>
          <p className="mt-2">{text(item.explanation)}</p>
        </div>
        <div className={`mt-3 ${feature ? "lg:mt-0 lg:pt-6" : ""}`}>
          <Signs item={item} />
        </div>
      </div>

      <Link
        href={askHref(item.id)}
        className={`${linkClass} mt-auto pt-4 focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']`}
      >
        {conditions.askLabel}
        <span className="sr-only">: {item.name}</span>
        <ArrowRightIcon className="size-2" />
      </Link>
    </article>
  );
}

export function Conditions() {
  return (
    <Section divider id="conditions" aria-labelledby="conditions-title">
      <Container>
        <h2 id="conditions-title" className="text-h2 font-medium">
          {conditions.heading}
        </h2>
        <p className="mt-2 max-w-measure text-ink/80">{text(conditions.intro)}</p>

        {/*
          Phones: one column. Tablets: two, Asthma across both, then three even pairs ending with the panel.
          Desktop: Asthma across the full row, then the other five cards and the panel as two even
          rows of three.
        */}
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {conditions.items.map((item, i) => (
            <ConditionCard key={item.id} item={item} index={i} feature={i === 0} />
          ))}

          <div className="flex flex-col justify-center gap-2 rounded-xl bg-teal-soft p-4 md:p-5">
            <h3 className="text-h3 font-medium">
              {conditions.notSure.title}
            </h3>
            <p className="max-w-measure">{text(conditions.notSure.body)}</p>
            <Link href={askHref()} className={`${linkClass} mt-1 min-h-6`}>
              {conditions.notSure.link}
              <ArrowRightIcon className="size-2" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
