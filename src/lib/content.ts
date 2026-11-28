import rawAbout from "@content/about.json";
import rawBlog from "@content/blog.json";
import rawBooking from "@content/booking.json";
import rawConditions from "@content/conditions.json";
import rawErrors from "@content/errors.json";
import rawFooter from "@content/footer.json";
import rawGallery from "@content/gallery.json";
import rawHeader from "@content/header.json";
import rawHero from "@content/hero.json";
import rawHome from "@content/home.json";
import rawPrivacy from "@content/privacy.json";
import rawQuestions from "@content/questions.json";
import rawSeo from "@content/seo.json";
import rawServices from "@content/services.json";
import rawSite from "@content/site.json";
import rawStyleguide from "@content/styleguide.json";
import rawTerms from "@content/terms.json";
import rawVisit from "@content/visit.json";
import rawVisitProcess from "@content/visit-process.json";
import rawWhyUs from "@content/why-us.json";

/**
 * The doctor's name lives in one place (site.json → doctor.displayName). Copy elsewhere writes
 * {doctor}, filled in here as the content loads, so a change of name is a one-line edit.
 */
export function withDoctor<T>(data: T): T {
  const name = JSON.stringify(rawSite.doctor.displayName).slice(1, -1);
  return JSON.parse(JSON.stringify(data).replaceAll("{doctor}", name)) as T;
}

const about = withDoctor(rawAbout);
const blog = withDoctor(rawBlog);
const booking = withDoctor(rawBooking);
const conditions = withDoctor(rawConditions);
const errors = withDoctor(rawErrors);
const footer = withDoctor(rawFooter);
const gallery = withDoctor(rawGallery);
const header = withDoctor(rawHeader);
const hero = withDoctor(rawHero);
const home = withDoctor(rawHome);
const privacy = withDoctor(rawPrivacy);
const questions = withDoctor(rawQuestions);
const seo = withDoctor(rawSeo);
const services = withDoctor(rawServices);
const site = withDoctor(rawSite);
const styleguide = withDoctor(rawStyleguide);
const terms = withDoctor(rawTerms);
const visit = withDoctor(rawVisit);
const visitProcess = withDoctor(rawVisitProcess);
const whyUs = withDoctor(rawWhyUs);

export {
  about,
  blog,
  booking,
  conditions,
  errors,
  footer,
  gallery,
  header,
  hero,
  home,
  privacy,
  questions,
  seo,
  services,
  site,
  styleguide,
  terms,
  visit,
  visitProcess,
  whyUs,
};

export type HeaderContent = typeof header;
export type BookingContent = typeof booking;
export type NavItem = (typeof site.navigation)[number];

/**
 * Whether search engines may index the site (site.json → SITE_INDEXABLE). While false, every page
 * is noindex, nofollow and there is no sitemap. Set true only once CLIENT_TODO.md's launch checklist is done.
 */
export const siteIndexable = site.SITE_INDEXABLE === true;

/** The doctor's photo, or null while site.json → DOCTOR_PHOTO_ENABLED is off or no photo is set. */
export function doctorPhoto(): string | null {
  return site.DOCTOR_PHOTO_ENABLED && isSupplied(site.doctor.photo) ? site.doctor.photo : null;
}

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
  openGraph: { type: "website" as const, siteName: site.clinicName, locale: "en_IN", images: [shareImage()] },
  twitter: { card: "summary_large_image" as const, images: [shareImage()] },
};

/**
 * The link preview for every page: public/share.jpg (made by `npm run share-image`), never a
 * generated image route. metadataBase makes the address absolute, e.g. https://drrsuresh.vercel.app/share.jpg.
 */
function shareImage() {
  return { url: seo.shareImage.file, width: 1200, height: 630, alt: seo.shareImage.alt, type: "image/jpeg" };
}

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

/** The clinic number as people read it, e.g. "+91 77026 59492". The links below are built from it. */
export const phoneDisplay = site.contact.phone;

/** The number as digits with the country code, or null if none is set. */
const phoneDigits = isSupplied(phoneDisplay) ? phoneDisplay.replace(/\D/g, "") : null;

/** tel: link for the clinic phone (site.json → contact.phone), or null if none is set. */
export function phoneHref(): string | null {
  return phoneDigits ? `tel:+${phoneDigits}` : null;
}

/**
 * WhatsApp chat link (site.json → contact.phone), with a message already typed when one
 * is given. Null if no number is set.
 */
export function whatsappHref(message?: string): string | null {
  if (!phoneDigits) return null;
  return `https://wa.me/${phoneDigits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** Social links that have been set, in display order. */
export function socialLinks(): { network: "youtube" | "instagram"; url: string }[] {
  return (["youtube", "instagram"] as const)
    .map((network) => ({ network, url: site.social[network] }))
    .filter((s) => isSupplied(s.url));
}

const MARKER = /^\[(DRAFT|CONFIRM|CONFIRM WITH CLINIC)\]\s*/;

/**
 * Review markers at the start of a string, in either order:
 *   [DRAFT]    wording waiting for the doctor's approval.
 *   [CONFIRM]  a fact the clinic has not confirmed.
 *   [CONFIRM WITH CLINIC]  the same, for a test or piece of equipment the clinic may not offer.
 * Both render as plain text; review mode outlines them. A bare "[CONFIRM]" means the value is not
 * supplied yet, so there is nothing to show outside review mode.
 */
function parse(value: string): { text: string; pending: boolean } {
  let rest = value;
  let pending = false;
  for (let m = MARKER.exec(rest); m; m = MARKER.exec(rest)) {
    if (m[1] !== "DRAFT") pending = true;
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

/** True while any sentence is still marked [DRAFT]. */
export function isDraft(copy: string | readonly string[]): boolean {
  const sentences = typeof copy === "string" ? [copy] : copy;
  return sentences.some((s) => /^(\[[A-Z ]+\]\s*)*\[DRAFT\]/.test(s));
}

/** Fills {placeholders} in a piece of copy. */
export function fill(copy: string, values: Record<string, string | number>): string {
  return copy.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
