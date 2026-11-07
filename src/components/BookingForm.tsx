"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { PhoneIcon } from "@/components/icons";
import {
  FIELDS,
  MESSAGE_MAX,
  normalisePhone,
  todayISO,
  validateAll,
  validateField,
  type BookingField,
  type BookingValues,
} from "@/lib/booking";
import type { BookingContent } from "@/lib/content";
import { pendingOutline } from "@/lib/review";

type BookingFormProps = {
  form: BookingContent["form"];
  /** The six conditions, so the dropdown always matches the Conditions section. */
  reasons: { value: string; label: string }[];
  success: { title: string; body: string; call: string };
  /** Shown above the form when no endpoint is set. Empty outside review mode. */
  devNote: string;
  /** Null while the form service is not set up. */
  endpoint: string | null;
  callHref: string;
  /** Id of the privacy note under the form, so the consent box can point to it. */
  privacyNoteId: string;
};

type Status = "idle" | "sending" | "sent" | "failed" | "unavailable";

const EMPTY: BookingValues = { name: "", phone: "", age: "", reason: "", day: "", message: "", consent: false };

// Every field carries suppressHydrationWarning: autofill tools stamp fdprocessedid on them before
// React hydrates (see Button.tsx). It ignores attribute differences on that element only.

const inputClass =
  // 44px tall: comfortable to tap without crowding the form. 16px text so phones do not zoom in.
  "mt-0.5 block min-h-[44px] w-full rounded-md border border-ink/60 bg-white px-1.5 py-1 text-[1rem] text-ink aria-invalid:border-2 aria-invalid:border-clay-deep";

function ErrorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="mt-0.5 size-2 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </svg>
  );
}

export function BookingForm({ form, reasons, success, devNote, endpoint, callHref, privacyNoteId }: BookingFormProps) {
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const errorId = (field: BookingField) => `${uid}-${field}-error`;

  const [values, setValues] = useState<BookingValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<BookingField, string>>>({});
  const [dirty, setDirty] = useState<Set<BookingField>>(new Set());
  const [status, setStatus] = useState<Status>("idle");
  const [summaryRequest, setSummaryRequest] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const errorList = FIELDS.filter((f) => errors[f]).map((f) => [f, errors[f]!] as const);

  // After a failed submit, take keyboard and screen reader focus to the list of problems.
  useEffect(() => {
    if (summaryRequest > 0) summaryRef.current?.focus();
  }, [summaryRequest]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  function update<F extends BookingField>(field: F, value: BookingValues[F]) {
    const next = { ...values, [field]: value };
    setValues(next);
    setDirty((d) => new Set(d).add(field));
    // Errors are first shown on blur. Once one is showing, it updates as the field is corrected.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: validateField(field, next, form.errors) }));
  }

  function blur(field: BookingField) {
    // An untouched empty field is only flagged on submit, so tabbing through does not shout.
    if (!dirty.has(field) && !errors[field]) return;
    setErrors((e) => ({ ...e, [field]: validateField(field, values, form.errors) }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Ignore repeat presses while sending. (The button stays enabled so keyboard focus is not lost.)
    if (status === "sending") return;

    // A bot filled the hidden field: look successful, send nothing.
    if (honeypotRef.current?.value) {
      setStatus("sent");
      return;
    }

    const found = validateAll(values, form.errors);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSummaryRequest((n) => n + 1);
      return;
    }

    if (!endpoint) {
      // Keep developers informed even when the review note is not shown.
      console.error("Booking form: no endpoint is set in content/booking.json, so this request was not sent.");
      setStatus("unavailable");
      return;
    }

    setStatus("sending");
    const reason = values.reason === "other" ? form.fields.reason.other : values.reason;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: normalisePhone(values.phone),
          age: values.age.trim() || null,
          reason: reason || null,
          preferredDay: values.day || null,
          message: values.message.trim() || null,
          consent: true,
        }),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="focus:outline-none">
        <h2 className="text-h3 font-medium">{success.title}</h2>
        <p className="mt-2">{success.body}</p>
        <Button variant="secondary" size="lg" href={callHref} className="mt-4 w-full sm:w-auto">
          <PhoneIcon className="size-2.5" />
          {success.call}
        </Button>
      </div>
    );
  }

  /**
   * Label, input, then any hint and an always-present error slot that announces itself.
   * Hints sit under the input, so labels and inputs line up across a row whether or not a field has one.
   */
  const field = (name: BookingField, control: ReactNode, opts: { optional?: boolean; hint?: string; span?: string } = {}) => (
    <div className={opts.span ?? ""}>
      <label htmlFor={id(name)} className="text-[0.9375rem] font-medium">
        {form.fields[name].label}
        {opts.optional && <span className="font-normal text-ink/75"> ({form.optional})</span>}
      </label>
      {control}
      {opts.hint && (
        <p id={`${id(name)}-hint`} className="mt-0.5 text-[0.8125rem] text-ink/75">
          {opts.hint}
        </p>
      )}
      <p id={errorId(name)} aria-live="polite" className="text-small text-clay-deep">
        {errors[name] && (
          <span className="mt-1 flex gap-1">
            <ErrorIcon />
            {errors[name]}
          </span>
        )}
      </p>
    </div>
  );

  // A row of fields side by side from small tablets up; one column on phones.
  const row = "grid items-start gap-y-3 sm:grid-cols-2 sm:gap-x-3";

  const describedBy = (name: BookingField, hint = false) => [hint && `${id(name)}-hint`, errorId(name)].filter(Boolean).join(" ");
  const invalid = (name: BookingField) => (errors[name] ? true : undefined);

  return (
    <form
      noValidate
      // Without JavaScript the browser posts the form straight to the service.
      action={endpoint ?? undefined}
      method="post"
      onSubmit={submit}
      aria-labelledby={`${uid}-title`}
      className="relative space-y-3"
    >
      <h2 id={`${uid}-title`} className="text-[1.375rem] leading-tight font-medium">
        {form.title}
      </h2>

      {!endpoint && devNote && <p className={`${pendingOutline} text-small text-ink/80`}>{devNote}</p>}

      {errorList.length > 0 && summaryRequest > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby={`${uid}-summary`}
          className="rounded-lg border-2 border-clay-deep p-3 focus:outline-none focus-visible:outline-2 focus-visible:outline-teal"
        >
          <h3 id={`${uid}-summary`} className="font-sans font-medium">
            {form.errors.summaryTitle}
          </h3>
          <ul className="mt-1 space-y-0.5">
            {errorList.map(([name, message]) => (
              <li key={name}>
                <a
                  href={`#${id(name)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(id(name))?.focus();
                  }}
                  className="text-clay-deep underline underline-offset-4"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={row}>
        {field(
          "name",
          <input
            id={id("name")}
            suppressHydrationWarning
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={invalid("name")}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />,
        )}
  
        {field(
          "phone",
          <input
            id={id("phone")}
            suppressHydrationWarning
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => blur("phone")}
            aria-invalid={invalid("phone")}
            aria-describedby={describedBy("phone", true)}
            className={inputClass}
          />,
          { hint: form.fields.phone.hint },
        )}
      </div>

      {/* Age, day and reason: two across on tablets (reason below), three across on desktop. */}
      <div className={`${row} lg:grid-cols-3`}>
        {field(
          "age",
          <input
            id={id("age")}
            suppressHydrationWarning
            name="age"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={values.age}
            onChange={(e) => update("age", e.target.value)}
            onBlur={() => blur("age")}
            aria-invalid={invalid("age")}
            aria-describedby={describedBy("age")}
            className={inputClass}
          />,
          { optional: true },
        )}

        {field(
          "day",
          <input
            id={id("day")}
            suppressHydrationWarning
            name="day"
            type="date"
            value={values.day}
            // Set when used, not when rendered, so the server and browser never disagree about "today".
            onFocus={(e) => (e.currentTarget.min = todayISO())}
            onChange={(e) => update("day", e.target.value)}
            onBlur={() => blur("day")}
            aria-invalid={invalid("day")}
            aria-describedby={describedBy("day")}
            className={inputClass}
          />,
          { optional: true },
        )}

        {field(
          "reason",
          <select
            id={id("reason")}
            suppressHydrationWarning
            name="reason"
            value={values.reason}
            onChange={(e) => update("reason", e.target.value)}
            aria-describedby={describedBy("reason")}
            className={inputClass}
          >
            <option value="">{form.fields.reason.placeholder}</option>
            {reasons.map((r) => (
              <option key={r.value} value={r.label}>
                {r.label}
              </option>
            ))}
            <option value="other">{form.fields.reason.other}</option>
          </select>,
          { optional: true, span: "sm:col-span-2 lg:col-span-1" },
        )}
      </div>

      {field(
        "message",
        <>
          <textarea
            id={id("message")}
            suppressHydrationWarning
            name="message"
            rows={2}
            maxLength={MESSAGE_MAX}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={invalid("message")}
            aria-describedby={`${describedBy("message", true)} ${id("message")}-count`}
            className={`${inputClass} resize-y`}
          />
          {/* Hint on the left, character count on the right, on one line under the box. */}
          <div className="mt-0.5 flex justify-between gap-2 text-[0.8125rem] text-ink/75">
            <p id={`${id("message")}-hint`}>{form.fields.message.hint}</p>
            <p id={`${id("message")}-count`} className="shrink-0 tabular-nums">
              {form.fields.message.counter.replace("{count}", String(values.message.length)).replace("{max}", String(MESSAGE_MAX))}
            </p>
          </div>
        </>,
        { optional: true },
      )}

      <div>
        <div className="flex items-start gap-2">
          {/* A 44px tap target around the 24px box; the negative margins keep it in line with the text. */}
          <label className="-mx-[10px] -my-1 flex size-[44px] shrink-0 items-center justify-center">
            <input
              id={id("consent")}
              suppressHydrationWarning
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={(e) => update("consent", e.target.checked)}
              onBlur={() => blur("consent")}
              aria-invalid={invalid("consent")}
              aria-describedby={`${errorId("consent")} ${privacyNoteId}`}
              className="size-3 accent-teal"
            />
          </label>
          {/* The link sits beside the label, not inside it, so the checkbox's name is just the agreement. */}
          <p>
            <label htmlFor={id("consent")}>{form.fields.consent.label}</label>{" "}
            <a href={`#${privacyNoteId}`} className="relative text-teal underline underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-2 after:content-['']">
              {form.fields.consent.privacyLink}
            </a>
          </p>
        </div>
        <p id={errorId("consent")} aria-live="polite" className="text-small text-clay-deep">
          {errors.consent && (
            <span className="mt-1 flex gap-1">
              <ErrorIcon />
              {errors.consent}
            </span>
          )}
        </p>
      </div>

      {/* Honeypot: invisible and unreachable for people; bots that fill it are quietly ignored. */}
      <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
        <label htmlFor={id("website")}>{form.honeypot}</label>
        <input suppressHydrationWarning ref={honeypotRef} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {(status === "failed" || status === "unavailable") && (
        <p role="alert" className="flex gap-1 rounded-lg bg-clay/10 p-2 text-small">
          <span className="text-clay-deep">
            <ErrorIcon />
          </span>
          {status === "failed" ? form.errors.sendFailed : form.errors.notAvailable}
        </p>
      )}

      <Button type="submit" className="w-full sm:w-auto">
        {status === "sending" ? form.sending : form.submit}
      </Button>
    </form>
  );
}
