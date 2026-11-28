import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { errors, footer, phoneHref, whatsappHref } from "@/lib/content";

const copy = errors.notFound;

// Next.js answers with a 404 status and adds <meta name="robots" content="noindex"> itself, so no robots
// setting here (one would add a second tag). One title, from the layout's template ("Page not found · clinic name").
export const metadata: Metadata = {
  title: copy.title,
};

/** The 404 page for unknown addresses and for notFound(): a way back, and a way to reach the clinic. */
export default function NotFound() {
  const call = phoneHref();
  const whatsapp = whatsappHref(copy.whatsappMessage);

  return (
    <main id="main" tabIndex={-1} className="py-8 focus:outline-none md:py-12">
      <Container>
        <h1 className="text-h1">{copy.heading}</h1>
        <p className="mt-3 max-w-measure text-lead text-ink/80">{copy.body}</p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button variant="secondary" size="lg" href="/" className="w-full sm:w-auto">
            {copy.home}
          </Button>
          <Button variant="outline" size="lg" href="/services" className="w-full sm:w-auto">
            {copy.services}
          </Button>
        </div>

        {(call || whatsapp) && (
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {call && (
              <Button variant="outline" size="lg" href={call} className="w-full sm:w-auto">
                <PhoneIcon className="size-2.5" />
                {copy.call}
              </Button>
            )}
            {whatsapp && (
              <Button variant="outline" size="lg" href={whatsapp} newTab={footer.newTab} className="w-full sm:w-auto">
                <WhatsAppIcon className="size-2.5" />
                {copy.whatsapp}
              </Button>
            )}
          </div>
        )}
      </Container>
    </main>
  );
}
