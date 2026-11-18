import { Button } from "@/components/Button";
import { Conditions } from "@/components/Conditions";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Questions } from "@/components/Questions";
import { Section } from "@/components/Section";
import { ServiceList } from "@/components/ServiceList";
import { TestsList } from "@/components/TestsList";
import { VisitProcess } from "@/components/VisitProcess";
import { seo, services, text } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/services", ...seo.services });

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <JsonLd data={breadcrumbJsonLd([{ name: seo.services.title, path: "/services" }])} />
      <PageIntro title={services.heading} intro={text(services.intro)} />
      <ServiceList />
      <Conditions />
      <TestsList />
      <VisitProcess />
      <Questions />
      <Section divider aria-labelledby="services-book-title">
        <Container className="md:text-center">
          <h2 id="services-book-title" className="text-h2 font-medium">
            {services.book.heading}
          </h2>
          <p className="mt-2 max-w-measure md:mx-auto">{text(services.book.body)}</p>
          <Button size="lg" href={services.book.href} className="mt-4 w-full sm:w-auto">
            {services.book.label}
          </Button>
        </Container>
      </Section>
    </main>
  );
}
