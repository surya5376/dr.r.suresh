"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { pendingOutline } from "@/lib/review";

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
  /** Condition ids whose "Ask about this" link should open this item. */
  reasons: string[];
  pending: boolean;
};

type AccordionProps = {
  items: AccordionItem[];
  pendingNote: string;
};

// Phones and tablets: one answer open at a time. Desktop: open as many as you like.
const SINGLE_OPEN = "(width < 64rem)";

/** Opens the item matching ?reason=<condition id>. Reads the address, so it renders on the client only. */
function ReasonSync({ onReason }: { onReason: (reason: string) => void }) {
  const reason = useSearchParams().get("reason");
  useEffect(() => {
    if (reason) onReason(reason);
  }, [reason, onReason]);
  return null;
}

function PlusMinusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="mt-0.5 size-3 shrink-0 text-teal" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round">
      <path d="M5 12h14" />
      <path d="M12 5v14" className="group-aria-expanded:hidden" />
    </svg>
  );
}

/** Accessible accordion: a heading holding a button per question, each controlling a labelled region. */
export function Accordion({ items, pendingNote }: AccordionProps) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpen((current) => {
      const next = window.matchMedia(SINGLE_OPEN).matches ? new Set<string>() : new Set(current);
      if (current.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openForReason = useCallback(
    (reason: string) => {
      const match = items.find((item) => item.reasons.includes(reason));
      if (match) setOpen(new Set([match.id]));
    },
    [items],
  );

  // Desktop: first half in the left column, second half in the right. Phones: one column, in order.
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    // 12px between questions, within a column and where the two columns stack on phones.
    <div className="grid gap-x-6 gap-y-1.5 lg:grid-cols-2">
      <Suspense fallback={null}>
        <ReasonSync onReason={openForReason} />
      </Suspense>

      {columns.map((column, c) => (
        <div key={c} className="flex flex-col gap-1.5">
          {column.map((item) => {
            const isOpen = open.has(item.id);
            return (
              <div key={item.id} className="rounded-lg border border-ink/15 px-2 md:px-3">
                <div className={item.pending ? `my-1 ${pendingOutline}` : ""}>
                  <h3>
                    <button
                      suppressHydrationWarning
                      type="button"
                      id={`${item.id}-question`}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-answer`}
                      onClick={() => toggle(item.id)}
                      className="group flex min-h-7 w-full items-start justify-between gap-3 py-3 text-left font-sans text-lead font-medium hover:text-teal"
                    >
                      <span>{item.question}</span>
                      <PlusMinusIcon />
                    </button>
                  </h3>
                  <div
                    id={`${item.id}-answer`}
                    role="region"
                    aria-labelledby={`${item.id}-question`}
                    hidden={!isOpen}
                    data-accordion-panel
                    className="pr-6 pb-4"
                  >
                    <p className="max-w-measure text-ink/90">{item.answer}</p>
                  </div>
                  {item.pending && <p className="pb-2 text-[0.75rem] text-ink/75">{pendingNote}</p>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
