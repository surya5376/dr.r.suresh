import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

/** A page the clinic still has to supply, such as the privacy notice or terms of use. */
export function PlaceholderPage({ title, body, back }: { title: string; body: string; back: string }) {
  return (
    <main id="main" tabIndex={-1} className="py-8 focus:outline-none md:py-12">
      <Container>
        <h1 className="text-h1">{title}</h1>
        <p className="mt-3 max-w-measure">{body}</p>
        <Button variant="text" href="/" className="mt-4">
          {back}
        </Button>
      </Container>
    </main>
  );
}
