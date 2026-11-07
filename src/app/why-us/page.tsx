import { Container } from "@/components/Container";
import { MissionVision } from "@/components/HomeSections";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { seo, text, whyUs } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/why-us", ...seo.whyUs });

export default function WhyUsPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.whyUs.title, path: "/why-us" }])} />
      <PageIntro title={whyUs.heading} intro={text(whyUs.intro)} />
      <div className="mt-6 md:mt-8">
        <MissionVision full />
      </div>
      <Section divider aria-labelledby="why-points-title">
        <Container>
          <h2 id="why-points-title" className="text-h2 font-medium">
            {whyUs.pointsTitle}
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {whyUs.points.map((point, i) => (
              <li key={i} className="rounded-xl border border-sand p-3 md:p-4">
                <h3 className="text-h3 font-medium">{text(point.title)}</h3>
                <p className="mt-2">{text(point.text)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </main>
  );
}
