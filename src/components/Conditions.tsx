import Link from "next/link";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/icons";
import { InfoImage, imageOf } from "@/components/InfoImage";
import { Section } from "@/components/Section";
import { conditions, text } from "@/lib/content";

type Condition = (typeof conditions.items)[number];

/** The Questions section reads ?reason=<id> to pre-select why the patient is writing. */
const askHref = (id?: string) => (id ? `/services?reason=${id}#questions` : "/services#questions");

const linkClass =
  "inline-flex items-center gap-1 self-start font-medium text-teal underline decoration-1 underline-offset-4 hover:decoration-2";

/** Cards in group order, so numbering runs 01, 02, … across the groups. */
const byId = new Map(conditions.items.map((item) => [item.id, item]));
const groups = conditions.groups.map((group) => ({
  ...group,
  cards: group.items.flatMap((id) => byId.get(id) ?? []),
}));
const position = new Map(groups.flatMap((g) => g.cards).map((item, i) => [item.id, i]));

function Signs({ item }: { item: Condition }) {
  return (
    <div>
      <p className="text-small font-medium text-teal">{conditions.signsLabel}</p>
      {/* A compact list in small text, so the image carries the detail. */}
      <ul className="mt-0.5 space-y-0.5 text-small text-ink/85">
        {item.signs.map((sign, i) => (
          <li key={i} className="flex gap-1.5">
            <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full bg-sage" />
            <span>{text(sign)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConditionCard({ item }: { item: Condition }) {
  const titleId = `condition-${item.id}`;
  const index = position.get(item.id) ?? 0;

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
      ].join(" ")}
    >
      <InfoImage image={imageOf(item)} className="mb-3" />
      <p className="text-small font-medium text-teal tabular-nums">{String(index + 1).padStart(2, "0")}</p>
      <h4 id={titleId} className="mt-1 scroll-mt-11 text-h3 font-medium">
        {item.name}
      </h4>
      <p className="mt-2">{text(item.explanation)}</p>
      <div className="mt-3">
        <Signs item={item} />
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

function NotSure() {
  return (
    <div className="flex flex-col justify-center gap-2 rounded-xl bg-teal-soft p-4 md:p-5">
      <h4 className="text-h3 font-medium">{conditions.notSure.title}</h4>
      <p className="max-w-measure">{text(conditions.notSure.body)}</p>
      <Link href={askHref()} className={`${linkClass} mt-1 min-h-6`}>
        {conditions.notSure.link}
        <ArrowRightIcon className="size-2" />
      </Link>
    </div>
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
          Each group is its own grid under a heading: one column on phones, two on tablets, three on
          desktop. Every card is the same width, and cards in a row stretch to share a height.
          The "Not sure" panel is the last tile of the last group.
        */}
        {groups.map((group, g) => (
          <section key={group.id} aria-labelledby={`conditions-group-${group.id}`} className="mt-8 first-of-type:mt-6">
            <h3 id={`conditions-group-${group.id}`} className="text-lead font-medium text-ink/80">
              {text(group.heading)}
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {group.cards.map((item) => (
                <ConditionCard key={item.id} item={item} />
              ))}
              {g === groups.length - 1 && <NotSure />}
            </div>
          </section>
        ))}
      </Container>
    </Section>
  );
}
