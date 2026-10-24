// Review mode: shows the scaffolding used while the clinic confirms content. Off by default, so the
// live build never shows it. Turn it on with NEXT_PUBLIC_REVIEW_MODE=true (for example in .env.local).
//
// In review mode, anything unconfirmed or still a placeholder is shown with a dashed yellow outline
// and a note. Outside it, those decorations disappear, and an item with no real value yet
// (a placeholder such as [HOURS], or a bare [CONFIRM]) is not rendered at all.

export const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE === "true";

/** Dashed yellow outline for an unconfirmed item. Review mode only; not a brand colour. */
export const pendingOutline = "rounded-sm outline-2 outline-offset-4 outline-[#E0B400] outline-dashed";

/** The outline classes when an item is pending and review mode is on; otherwise nothing. */
export function reviewOutline(pending: boolean): string {
  return reviewMode && pending ? pendingOutline : "";
}

/** Whether to render an item: always in review mode, otherwise only once it has a real value. */
export function shows(supplied: boolean): boolean {
  return reviewMode || supplied;
}
