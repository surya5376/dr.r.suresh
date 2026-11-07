import { Container, Grid } from "@/components/Container";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { Section } from "@/components/Section";
import { about, confirm, site, text } from "@/lib/content";
import { reviewMode, reviewOutline } from "@/lib/review";

type Field = keyof typeof about.qualifications.labels;
type Pair = { field: Field; label: string; text: string; pending: boolean };
const fields: Field[] = ["degree", "institution", "year"];

/** One qualification as label/value pairs. Fixed column widths so rows line up with each other. */
function QualificationRow({ pairs }: { pairs: Pair[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-ink/15 py-2 md:grid-cols-[15rem_minmax(0,1fr)_9rem] lg:grid-cols-2">
      {pairs.map(({ field, label, text: value, pending }) => (
        // A row with a single value (the merged degrees) takes the full width instead of the Degree column.
        <div
          key={field}
          className={`${pairs.length === 1 ? "col-span-full" : field === "degree" ? "col-span-2 md:col-span-1 lg:col-span-2" : ""} ${reviewOutline(pending)}`}
        >
          <dt className="text-small text-ink/75">{label}</dt>
          <dd className={`mt-0.5 ${field === "degree" ? "font-medium" : ""}`}>
            {value || <span className="text-ink/75 italic">{about.qualifications.pendingNote}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Degree, institution and year for each qualification. Only confirmed values are shown outside
 * review mode; while no institution or year is confirmed, the degrees are merged into one row
 * that matches the hero caption ("MBBS, MD (Pulmonary Medicine)").
 */
function qualificationRows(): Pair[][] {
  const labels = about.qualifications.labels;
  const rows = about.qualifications.items.map((item) =>
    fields
      .map((field) => ({ field, label: labels[field], ...confirm(item[field]) }))
      .filter((pair) => reviewMode || (!pair.pending && pair.text !== "")),
  );
  const hasDetails = rows.some((pairs) => pairs.some((p) => p.field !== "degree"));
  if (reviewMode || hasDetails) return rows;
  return [[{ field: "degree", label: about.qualifications.mergedLabel, text: site.doctor.qualifications, pending: false }]];
}

export function About() {
  return (
    <Section reveal={false} id="about" aria-labelledby="about-title">
      <Container>
        {/*
          Phones: heading, portrait, bio, qualifications, then the pull line, in reading order (set by `order`).
          Desktop: the heading across the top, then portrait and qualifications in columns 1–5 and bio
          and pull line in 7–12. The two wrappers step aside on phones (display: contents) so their
          children can be ordered together.
        */}
        <Grid className="gap-y-5 lg:gap-y-6">
          <div className="order-1 col-span-full lg:order-none lg:col-span-9">
            <p className="text-[0.8125rem] leading-tight font-medium tracking-[0.14em] text-teal uppercase">
              {about.label}
            </p>
            <h1 id="about-title" className="mt-2 text-h1">
              {text(about.heading)}
            </h1>
          </div>

          <div className="contents lg:col-span-5 lg:block">
            {/* Capped on tablets so the card does not fill the screen. */}
            <div className="order-2 col-span-full md:max-w-[26rem] lg:order-none lg:max-w-none">
              <DoctorPortrait preload />
            </div>

            <div className="order-4 col-span-full lg:order-none lg:mt-6">
              <h2 id="qualifications-title" className="font-sans text-[0.8125rem] leading-tight font-medium tracking-[0.14em] text-teal uppercase">
                {about.qualifications.title}
              </h2>
              <ul aria-labelledby="qualifications-title" className="mt-2 border-b border-ink/15">
                {qualificationRows().map((pairs) => (
                  <li key={pairs[0].text}>
                    <QualificationRow pairs={pairs} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="contents lg:col-span-6 lg:col-start-7 lg:flex lg:flex-col lg:gap-6">
            <div className="order-3 col-span-full max-w-measure space-y-3 lg:order-none">
              {about.bio.map((paragraph, i) => (
                <p key={i}>{text(paragraph)}</p>
              ))}
            </div>

            <p className="order-5 col-span-full max-w-measure border-l-2 border-sage pl-3 font-serif text-h3 text-teal italic lg:order-none">
              {text(about.pullLine)}
            </p>
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
