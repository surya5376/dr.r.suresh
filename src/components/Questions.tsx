import { Fragment, type ReactNode } from "react";
import { Accordion, type AccordionItem } from "@/components/Accordion";
import { Container } from "@/components/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { confirm, phoneHref, questions, text, whatsappHref } from "@/lib/content";
import { reviewMode } from "@/lib/review";
import { faqJsonLd } from "@/lib/structured-data";

// Until the clinic supplies its numbers, both contact links lead to the map section.
const FALLBACK_HREF = "/#map";

/** The questions to show. Ones awaiting the clinic show too; review mode outlines them. */
function visibleItems(): AccordionItem[] {
  return questions.items
    .map((item, i) => {
      const question = confirm(item.question);
      const answer = confirm(item.answer);
      return {
        id: `faq-${i + 1}`,
        question: question.text,
        answer: answer.text,
        reasons: item.reasons,
        pending: reviewMode && (question.pending || answer.pending),
      };
    })
    .filter((item) => item.question !== "" && item.answer !== "");
}

/** "Not finding your answer? {call} or {message}." with the placeholders as links. */
function ContactLine() {
  const links: Record<string, { label: string; href: string; icon: ReactNode }> = {
    call: { label: questions.contact.call, href: phoneHref() ?? FALLBACK_HREF, icon: <PhoneIcon className="size-2" /> },
    message: {
      label: questions.contact.message,
      href: whatsappHref(questions.contact.whatsappMessage) ?? FALLBACK_HREF,
      icon: <WhatsAppIcon className="size-2" />,
    },
  };
  const parts = text(questions.contact.line).split(/\{(\w+)\}/);

  return (
    <p className="mt-2 max-w-measure text-ink/80">
      {parts.map((part, i) =>
        i % 2 === 1 && links[part] ? (
          <a
            key={i}
            href={links[part].href}
            className="inline-flex min-h-[44px] items-center gap-0.5 font-medium text-teal underline underline-offset-4 hover:decoration-2"
          >
            {links[part].icon}
            {links[part].label}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  );
}

export function Questions() {
  const items = visibleItems();

  // Nothing to show until the clinic confirms at least one answer.
  if (items.length === 0) return null;

  return (
    <Section divider id="questions" aria-labelledby="questions-title">
      <JsonLd data={faqJsonLd(items)} />
      <Container>
        <h2 id="questions-title" className="text-h2 font-medium">
          {questions.heading}
        </h2>
        <ContactLine />
        <div className="mt-6">
          <Accordion items={items} pendingNote={reviewMode ? questions.pendingNote : ""} />
        </div>
      </Container>
    </Section>
  );
}
