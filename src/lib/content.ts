import rawAbout from "@content/about.json";
import rawBooking from "@content/booking.json";
import rawConditions from "@content/conditions.json";
import rawFooter from "@content/footer.json";
import rawHeader from "@content/header.json";
import rawHero from "@content/hero.json";
import rawPrivacy from "@content/privacy.json";
import rawQuestions from "@content/questions.json";
import rawSeo from "@content/seo.json";
import rawSite from "@content/site.json";
import rawStyleguide from "@content/styleguide.json";
import rawTerms from "@content/terms.json";
import rawVisit from "@content/visit.json";
import rawVisitProcess from "@content/visit-process.json";

/**
 * The doctor's name lives in one place (site.json → doctor.displayName). Copy elsewhere writes
 * {doctor}, filled in here as the content loads, so a change of name is a one-line edit.
 */
function withDoctor<T>(data: T): T {
  const name = JSON.stringify(rawSite.doctor.displayName).slice(1, -1);
  return JSON.parse(JSON.stringify(data).replaceAll("{doctor}", name)) as T;
}

const about = withDoctor(rawAbout);
const booking = withDoctor(rawBooking);
const conditions = withDoctor(rawConditions);
const footer = withDoctor(rawFooter);
const header = withDoctor(rawHeader);
const hero = withDoctor(rawHero);
const privacy = withDoctor(rawPrivacy);
const questions = withDoctor(rawQuestions);
const seo = withDoctor(rawSeo);
const site = withDoctor(rawSite);
const styleguide = withDoctor(rawStyleguide);
const terms = withDoctor(rawTerms);
const visit = withDoctor(rawVisit);
const visitProcess = withDoctor(rawVisitProcess);

export {
  about,
  booking,
  conditions,
  footer,
  header,
  hero,
  privacy,
  questions,
  seo,
  site,
  styleguide,
  terms,
  visit,
  visitProcess,
};

export type HeaderContent = typeof header;
export type BookingContent = typeof booking;

/** True while a fact is still a placeholder such as "[PHONE]". */
export function isPlaceholder(value: string): boolean {
  return /^\[[A-Z_]+\]$/.test(value.trim());
}

/** True if a placeholder appears anywhere in the copy, as in "[YEARS] years in practice". */
export function hasPlaceholder(value: string): boolean {
  return /\[[A-Z_]+\]/.test(value);
}

/** True once a value has really been supplied: not blank and not a placeholder. */
export function isSupplied(value: string): boolean {
  return value.trim() !== "" && !isPlaceholder(value);
}

export type Session = { opens: string; closes: string };
export type OpeningDay = { day: string; sessions: Session[] };

/** The clinic's week, typed: JSON alone cannot say what an empty list of sessions will hold. */
export const openingWeek = site.hours.week as OpeningDay[];

/** "17:00" as "5:00 pm", the way times are written in India. */
export function formatTime(time24: string): string {
  const [h, m] = time24.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** The site's own address with no trailing slash. SITE_URL overrides content; local until the domain is known. */
export function siteUrl(): string {
  const configured = process.env.SITE_URL || site.url;
  return (isSupplied(configured) ? configured : "http://localhost:3000").replace(/\/$/, "");
}

/**
 * Sharing settings every page starts from. Next.js replaces, rather than merges, a page's
 * openGraph and twitter blocks, so pages spread these in instead of relying on the layout's.
 */
export const shareDefaults = {
  openGraph: { type: "website", siteName: site.clinicName, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
} as const;

/** The clinic as a search for Google Maps: its name and every address line. */
export function clinicMapsQuery(): string {
  return `${site.clinicName}, ${site.address.lines.join(", ")}`;
}

/**
 * Google Maps directions to the clinic. The clinic's own Maps listing lands on the right door;
 * until it is supplied, directions search for the name and address, which is only trustworthy
 * once the address is confirmed.
 */
export function directions(): { href: string; pending: boolean } {
  const place = site.address.mapsPlaceUrl;
  if (isSupplied(place)) return { href: place, pending: false };
  return {
    href: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinicMapsQuery())}`,
    pending: !site.address.verified,
  };
}

/** The clinic number as people read it, e.g. "+91 99630 60098". */
export const phoneDisplay = site.contact.phoneDisplay;

/** tel: link for the clinic phone (site.json → contact.phoneTel), or null if none is set. */
export function phoneHref(): string | null {
  const tel = site.contact.phoneTel;
  return isSupplied(tel) ? `tel:${tel}` : null;
}

/**
 * WhatsApp chat link (site.json → contact.whatsappNumber), with a message already typed when one
 * is given. Null if no number is set.
 */
export function whatsappHref(message?: string): string | null {
  const number = site.contact.whatsappNumber;
  if (!isSupplied(number)) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** Social links that have been set, in display order. */
export function socialLinks(): { network: "youtube" | "instagram"; url: string }[] {
  return (["youtube", "instagram"] as const)
    .map((network) => ({ network, url: site.social[network] }))
    .filter((s) => isSupplied(s.url));
}

const MARKER = /^\[(DRAFT|CONFIRM)\]\s*/;

/**
 * Review markers at the start of a string, in either order:
 *   [DRAFT]    wording waiting for the doctor's approval.
 *   [CONFIRM]  a fact the clinic has not confirmed.
 * Both render as plain text; review mode outlines them. A bare "[CONFIRM]" means the value is not
 * supplied yet, so there is nothing to show outside review mode.
 */
function parse(value: string): { text: string; pending: boolean } {
  let rest = value;
  let pending = false;
  for (let m = MARKER.exec(rest); m; m = MARKER.exec(rest)) {
    if (m[1] === "CONFIRM") pending = true;
    rest = rest.slice(m[0].length);
  }
  return { text: rest, pending };
}

/**
 * Copy is either one string or a list of sentences. Sentences are stored separately so the
 * doctor can approve them one at a time. Review markers never render.
 */
export function text(copy: string | readonly string[]): string {
  const sentences = typeof copy === "string" ? [copy] : copy;
  return sentences.map((s) => parse(s).text).join(" ");
}

/** Reads copy that may be marked [CONFIRM]: its text, and whether it is still waiting on the clinic. */
export function confirm(copy: string | readonly string[]): { text: string; pending: boolean } {
  const sentences = typeof copy === "string" ? [copy] : copy;
  return { text: text(sentences), pending: sentences.some((s) => parse(s).pending) };
}

/** Fills {placeholders} in a piece of copy. */
export function fill(copy: string, values: Record<string, string | number>): string {
  return copy.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
