import Link from "next/link";
import { Fragment } from "react";
import { BookingForm } from "@/components/BookingForm";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Section } from "@/components/Section";
import { booking, conditions, fill, isPlaceholder, phoneDisplay, phoneHref, text, whatsappHref } from "@/lib/content";
import { reviewMode, reviewOutline, shows } from "@/lib/review";

const PRIVACY_NOTE_ID = "booking-privacy";

export function Booking() {
  const endpoint = booking.endpoint.trim() === "" || isPlaceholder(booking.endpoint) ? null : booking.endpoint;
  const whatsapp = whatsappHref(booking.whatsapp.message);
  const call = phoneHref();
  const contactPending = whatsapp === null || call === null;
  const reasons = conditions.items.map((c) => ({ value: c.id, label: c.name }));
  const [privacyBefore, privacyAfter] = text(booking.privacy.text).split("{link}");

  return (
    <Section reveal={false} id="book" aria-labelledby="book-title">
      <Container>
        {/*
          A centred column about 830px wide: heading, intro and the WhatsApp and call buttons, then the
          form. Keeps every box a comfortable length on wide screens. Phones: the same order, full width.
        */}
        <div className="mx-auto max-w-[52rem]">
          <div className="md:text-center">
            <h1 id="book-title" className="text-h1">
              {booking.heading}
            </h1>
            <p className="mt-2 max-w-measure text-lead text-ink/80 md:mx-auto">{text(booking.intro)}</p>
          </div>

          {shows(!contactPending) && (
            <div className={`mt-4 ${reviewOutline(contactPending)}`}>
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap md:justify-center">
                <Button variant="secondary" size="lg" href={whatsapp ?? "/book"} className="w-full sm:w-auto">
                  <WhatsAppIcon className="size-2.5" />
                  {booking.whatsapp.label}
                </Button>
                <Button variant="outline" size="lg" href={call ?? "/book"} className="w-full sm:w-auto">
                  <PhoneIcon className="size-2.5" />
                  {fill(booking.call.label, { phone: phoneDisplay })}
                </Button>
              </div>
              {reviewMode && contactPending && <p className="mt-1 text-[0.75rem] text-ink/75">{booking.pendingNote}</p>}
            </div>
          )}

          <div className="mt-6 rounded-[20px] bg-teal-soft p-1 md:p-1.5">
            <div className="rounded-xl bg-white p-3 md:p-4">
              <BookingForm
                form={booking.form}
                reasons={reasons}
                success={{ ...booking.success, body: text(booking.success.body) }}
                // Only passed in review mode, so the note never reaches the live page.
                devNote={reviewMode ? booking.devNoteMissingEndpoint : ""}
                endpoint={endpoint}
                callHref={call ?? "/#map"}
                privacyNoteId={PRIVACY_NOTE_ID}
              />
            </div>
          </div>
          <p id={PRIVACY_NOTE_ID} className="mt-2 text-small text-ink/80 md:text-center">
            {privacyBefore}
            <Link href={booking.privacy.href} className="relative text-teal underline underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-2 after:content-['']">
              {booking.privacy.link}
            </Link>
            {privacyAfter !== undefined && <Fragment>{privacyAfter}</Fragment>}
          </p>
        </div>
      </Container>
    </Section>
  );
}
