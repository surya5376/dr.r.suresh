import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/Button";
import { Container, Grid } from "@/components/Container";
import { Section } from "@/components/Section";
import { fill, seo, styleguide as c, text } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { colours, contrast, grade, type ColourToken } from "@/lib/tokens";

// A tool for the people who build the site: available with `npm run dev`, a 404 in every production build.
const available = process.env.NODE_ENV === "development";

export function generateMetadata(): Metadata {
  // Production: hand over to the 404 page here too, so its title ("Page not found") is used.
  if (!available) notFound();
  return {
    ...pageMetadata({ path: "/styleguide", title: c.meta.title, description: seo.styleguide.description }),
    robots: { index: false, follow: false },
  };
}

type Swatch = {
  token: Exclude<ColourToken, "white">;
  // The pairings that matter for this colour: [text colour, background colour].
  pairs: [ColourToken, ColourToken][];
};

const swatches: Swatch[] = [
  { token: "ink", pairs: [["ink", "paper"]] },
  { token: "paper", pairs: [["ink", "paper"]] },
  { token: "teal", pairs: [["teal", "paper"], ["white", "teal"]] },
  { token: "teal-soft", pairs: [["ink", "teal-soft"]] },
  { token: "sage", pairs: [["sage", "paper"]] },
  { token: "clay", pairs: [["white", "clay"]] },
  { token: "clay-deep", pairs: [["white", "clay-deep"]] },
];

const swatchFill: Record<Swatch["token"], string> = {
  ink: "bg-ink",
  paper: "bg-paper",
  teal: "bg-teal",
  "teal-soft": "bg-teal-soft",
  sage: "bg-sage",
  clay: "bg-clay",
  "clay-deep": "bg-clay-deep",
};

const specimenClass: Record<string, string> = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2 font-medium",
  h3: "text-h3 font-medium",
};

const spacingScale = [
  { px: 8, bar: "w-1" },
  { px: 16, bar: "w-2" },
  { px: 24, bar: "w-3" },
  { px: 32, bar: "w-4" },
  { px: 48, bar: "w-6" },
  { px: 64, bar: "w-8" },
  { px: 96, bar: "w-12" },
];

function colourName(token: ColourToken): string {
  return token === "white" ? c.colour.whiteName : c.colour.roles[token].name;
}

/** A styleguide section: title and note on the left, examples on the right. */
function Block({ id, title, body, children }: { id: string; title: string; body: string; children?: ReactNode }) {
  return (
    <Section aria-labelledby={id}>
      <Container>
        <Grid className="gap-y-5 border-t border-ink/15 pt-6 md:pt-8">
          <header className="col-span-full lg:col-span-4">
            <h2 id={id} className="text-h2 font-medium">
              {title}
            </h2>
            <p className="mt-2 max-w-measure text-ink/75">{body}</p>
          </header>
          <div className="col-span-full lg:col-span-8">{children}</div>
        </Grid>
      </Container>
    </Section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-small font-medium text-teal">{children}</p>;
}

export default function StyleguidePage() {
  if (!available) notFound();

  const specRatio = contrast("white", "clay");
  const deepRatio = contrast("white", "clay-deep");

  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <Section reveal={false} aria-labelledby="intro">
        <Container>
          <Grid>
            <div className="col-span-full lg:col-span-9">
              <Label>{c.intro.eyebrow}</Label>
              <h1 id="intro" className="mt-2 text-display">
                {c.intro.title}
              </h1>
              <p className="mt-4 max-w-measure text-ink/75">{text(c.intro.body)}</p>
            </div>
          </Grid>
        </Container>
      </Section>

      <Block id="colour" title={c.colour.title} body={c.colour.body}>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 lg:grid-cols-4">
          {swatches.map(({ token, pairs }) => (
            <li key={token}>
              <div className={`h-12 rounded-md border border-ink/10 ${swatchFill[token]}`} />
              <p className="mt-2 font-medium">{c.colour.roles[token].name}</p>
              <p className="text-small tabular-nums text-ink/75">{colours[token]}</p>
              <p className="mt-1 text-small text-ink/75">{c.colour.roles[token].role}</p>
              <ul className="mt-1.5 space-y-0.5">
                {pairs.map(([fg, bg]) => {
                  const ratio = contrast(fg, bg);
                  return (
                    <li key={`${fg}-${bg}`} className="text-small">
                      <span className="tabular-nums">
                        {fill(c.colour.pairLabel, { fg: colourName(fg), bg: colourName(bg).toLowerCase(), ratio })}
                      </span>
                      <span className="block font-medium text-teal">{c.colour.contrastLabels[grade(ratio)]}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="type" title={c.type.title} body={c.type.body}>
        <div className="space-y-6">
          {c.type.specimens.map((s) => (
            <div key={s.level}>
              <Label>{s.label}</Label>
              <p className="text-small text-ink/75">{s.spec}</p>
              <p className={`mt-2 font-serif ${specimenClass[s.level]}`}>{text(s.sample)}</p>
            </div>
          ))}
          <div>
            <Label>{c.type.bodyText.label}</Label>
            <p className="text-small text-ink/75">{c.type.bodyText.spec}</p>
            <p data-measure className="mt-2 max-w-measure">
              {text(c.type.bodyText.sample)}
            </p>
          </div>
          <div>
            <Label>{c.type.small.label}</Label>
            <p className="text-small text-ink/75">{c.type.small.spec}</p>
            <p className="mt-2 text-small">{c.type.small.sample}</p>
          </div>
        </div>
      </Block>

      <Block id="buttons" title={c.buttons.title} body={c.buttons.body}>
        <div className="space-y-5">
          <div>
            <Label>{c.buttons.onPaper}</Label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Button href="#">{c.buttons.labels.primary}</Button>
              <Button variant="secondary" href="#">
                {c.buttons.labels.secondary}
              </Button>
              <Button variant="outline" href="#">
                {c.buttons.labels.outline}
              </Button>
              <Button variant="text" href="#">
                {c.buttons.labels.text}
              </Button>
              <Button disabled>{c.buttons.labels.disabled}</Button>
            </div>
          </div>
          <div className="rounded-lg bg-teal-soft p-3 md:p-4">
            <Label>{c.buttons.onTint}</Label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Button href="#">{c.buttons.labels.primary}</Button>
              <Button variant="secondary" href="#">
                {c.buttons.labels.secondary}
              </Button>
              <Button variant="outline" href="#">
                {c.buttons.labels.outline}
              </Button>
              <Button variant="text" href="#">
                {c.buttons.labels.text}
              </Button>
            </div>
          </div>
          <div className="rounded-lg border border-clay/60 p-3 md:p-4">
            <p className="font-medium">{c.buttons.clayNote.title}</p>
            <p className="mt-1 max-w-measure text-ink/75">
              {fill(text(c.buttons.clayNote.body), { specRatio, deepRatio })}
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {(
                [
                  ["clay", c.buttons.clayNote.specLabel, specRatio],
                  ["clay-deep", c.buttons.clayNote.deepLabel, deepRatio],
                ] as const
              ).map(([token, label, ratio]) => (
                <figure key={token}>
                  <span
                    aria-hidden
                    className={`inline-flex min-h-6 items-center rounded-md px-3 py-1.5 text-[1.0625rem] leading-tight font-medium text-white ${swatchFill[token]}`}
                  >
                    {c.buttons.labels.primary}
                  </span>
                  <figcaption className="mt-1 text-small tabular-nums text-ink/75">
                    {label} · {colours[token]} · {ratio}:1
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </Block>

      <Block id="panels" title={c.panels.title} body={c.panels.body}>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg bg-teal-soft p-3 md:p-4">
            <h3 className="text-h3 font-medium">{c.panels.tint.title}</h3>
            <ul className="mt-3 space-y-1.5">
              {c.panels.tint.items.map((item, i) => (
                <li key={i} className="flex gap-1.5">
                  <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-sage" />
                  <span>{text(item)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start rounded-lg bg-teal p-3 text-paper md:p-4">
            <h3 className="text-h3 font-medium">{c.panels.teal.title}</h3>
            <p className="mt-2 mb-4">{c.panels.teal.body}</p>
            <Button href="#" className="mt-auto">
              {c.buttons.labels.outline}
            </Button>
          </div>
        </div>
      </Block>

      <Block id="layout" title={c.layout.title} body={text(c.layout.body)}>
        <Label>{c.layout.gridLabel}</Label>
        <div className="mt-2 grid grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-12">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={`flex h-8 items-end justify-center rounded-sm bg-teal-soft pb-1 text-small tabular-nums text-teal ${
                i >= 8 ? "hidden lg:flex" : i >= 4 ? "hidden md:flex" : ""
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Label>{c.layout.spacingLabel}</Label>
          <ul className="mt-2 space-y-1">
            {spacingScale.map(({ px, bar }) => (
              <li key={px} className="flex items-center gap-2">
                <span className="w-4 text-small tabular-nums text-ink/75">{px}</span>
                <span aria-hidden className={`h-1 rounded-sm bg-teal ${bar}`} />
              </li>
            ))}
          </ul>
        </div>
      </Block>

      <Block id="motion" title={c.motion.title} body={text(c.motion.body)} />
    </main>
  );
}
