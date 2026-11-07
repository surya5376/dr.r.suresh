import { Container } from "@/components/Container";

/** The top of an inner page: its one h1 and an introductory line. */
export function PageIntro({ title, intro }: { title: string; intro: string }) {
  return (
    <Container className="pt-6 md:pt-8">
      <h1 className="text-h1">{title}</h1>
      <p className="mt-3 max-w-measure text-lead text-ink/80">{intro}</p>
    </Container>
  );
}
