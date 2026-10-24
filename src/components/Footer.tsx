import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { Container } from "@/components/Container";
import { ExternalLinkIcon, InstagramColorIcon, NavigateIcon, PhoneIcon, WhatsAppIcon, YouTubeColorIcon } from "@/components/icons";
import {
  conditions,
  fill,
  footer,
  isSupplied,
  phoneDisplay,
  phoneHref,
  site,
  socialLinks,
  text,
  whatsappHref,
} from "@/lib/content";
import { pendingOutline, reviewMode, shows } from "@/lib/review";
// The lung mark alone: the full logo's navy lettering would not read on the dark teal.
import logoMark from "../../public/logo-mark.png";

// In each platform's own colours, on white circles so they stand out clearly on the dark teal.
const socialIcons: Record<"youtube" | "instagram", ComponentType<{ className?: string }>> = {
  youtube: YouTubeColorIcon,
  instagram: InstagramColorIcon,
};

/**
 * The current year for the copyright line, worked out at build time. The longest cache profile keeps
 * pages static: the year refreshes on each deploy, and at least every 30 days.
 */
async function buildYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

// Standalone footer links are at least 48px tall, for comfortable tapping.
const link = "inline-flex min-h-6 min-w-6 items-center underline-offset-4 hover:underline";

/** An unconfirmed fact: outlined with a note in review mode, plain otherwise. */
function Pending({ pending, children }: { pending: boolean; children: ReactNode }) {
  if (!pending || !reviewMode) return <>{children}</>;
  return (
    <div className={pendingOutline}>
      {children}
      <p className="mt-0.5 text-[0.75rem] text-paper/75">{footer.pendingNote}</p>
    </div>
  );
}

/**
 * A footer column: a short sage rule on top, then its list. The heading is for screen readers;
 * the rule does the visual work.
 */
function Column({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <nav aria-labelledby={id}>
      <span aria-hidden="true" className="block h-[2px] w-8 rounded-full bg-sage" />
      <h2 id={id} className="sr-only">
        {title}
      </h2>
      <ul className="mt-3">{children}</ul>
    </nav>
  );
}

export async function Footer() {
  const year = await buildYear();
  const call = phoneHref();
  const whatsapp = whatsappHref(footer.actionBar.whatsappMessage);
  const social = socialLinks();
  const reg = footer.registration;
  const regSupplied = isSupplied(reg.value);
  const iconLink = `gap-1.5 ${link}`;

  return (
    // Focus rings switch to paper so they stay visible on the dark teal. A sage rule marks the top edge.
    <footer id="site-footer" className="border-t-2 border-sage bg-teal text-paper [&_:focus-visible]:outline-paper">
      <Container className="grid gap-6 py-8 md:grid-cols-2 md:py-10 lg:grid-cols-12 lg:gap-x-3">
        {/* Brand: mark and name, tagline, a short description, and the clinic's social links. */}
        <div className="md:col-span-2 lg:col-span-4 lg:pr-6">
          <Link href="/" className="inline-flex items-center gap-2" aria-label={`${site.clinicName}, home`}>
            <Image src={logoMark} alt="" className="size-8 shrink-0" sizes="64px" />
            <span className="font-serif text-[1.375rem] leading-tight">
              Shri Shri Pulmocare
              <span className="mt-0.5 block font-sans text-[0.75rem] font-medium tracking-[0.14em] text-paper/75 uppercase">
                &amp; Allergy Clinic
              </span>
            </span>
          </Link>
          <p className="mt-3 font-serif text-h3 text-sage italic">{footer.tagline}</p>
          <p className="mt-2 max-w-[28rem] text-small text-paper/80">{text(site.description)}</p>

          {social.length > 0 && (
            <ul className="mt-4 flex gap-1.5">
              {social.map((s) => {
                const Icon = socialIcons[s.network];
                return (
                  <li key={s.network}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-6 items-center justify-center rounded-full bg-white shadow-sm hover:bg-paper"
                    >
                      <Icon className="size-3" />
                      <span className="sr-only">
                        {footer.social[s.network]} {footer.newTab}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="lg:col-span-2">
          <Column id="footer-links" title={footer.columns.links}>
            {footer.links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`text-paper/90 ${link}`}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={footer.bookLink.href} className={`font-semibold text-sage ${link}`}>
                {footer.bookLink.label}
              </Link>
            </li>
          </Column>
        </div>

        <div className="lg:col-span-3">
          <Column id="footer-conditions" title={footer.columns.conditions}>
            {conditions.items.map((c) => (
              <li key={c.id}>
                {/* Lands on that condition's card. */}
                <Link href={`/#condition-${c.id}`} className={`text-paper/90 ${link}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </Column>
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <Column id="footer-contact" title={footer.columns.contact}>
            {shows(call !== null) && (
              <li>
                <Pending pending={!call}>
                  <a href={call ?? "/#visit"} className={iconLink}>
                    <PhoneIcon className="size-2.5 shrink-0 text-sage" />
                    <span className="sr-only">{footer.contact.call} </span>
                    {phoneDisplay}
                  </a>
                </Pending>
              </li>
            )}
            {shows(whatsapp !== null) && (
              <li>
                <a href={whatsapp ?? "/#book"} className={iconLink}>
                  <WhatsAppIcon className="size-2.5 shrink-0 text-sage" />
                  {footer.contact.whatsapp}
                </a>
              </li>
            )}
            <li>
              <Link href="/#visit" className={iconLink}>
                <NavigateIcon className="size-2.5 shrink-0 text-sage" />
                <span>
                  {footer.contact.place}
                  <span className="block text-small text-paper/70">{footer.contact.directions}</span>
                </span>
              </Link>
            </li>
          </Column>
        </div>
      </Container>

      {/* The medical disclaimer stays on every page: it carries the emergency number. */}
      <Container>
        <p className="border-t border-paper/15 py-3 text-small text-paper/80">{footer.disclaimer}</p>
      </Container>

      <div className="bg-teal-deep">
        <Container className="flex flex-col gap-2 py-3 text-small text-paper/80 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-1.5">
            {footer.legal.map((item, i) => (
              <li key={item.href} className="flex items-center gap-x-1.5">
                {i > 0 && <span aria-hidden="true" className="size-[3px] rounded-full bg-paper/40" />}
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="md:text-right">
            <p>{fill(footer.copyright, { year })}. All rights reserved.</p>
            <p className="mt-0.5">
              {footer.credit.text}{" "}
              <a
                href={footer.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-sage underline-offset-4 hover:underline"
              >
                {footer.credit.name}
                <ExternalLinkIcon className="size-1.5" />
                <span className="sr-only"> {footer.newTab}</span>
              </a>
            </p>
            {shows(regSupplied) && (
              <Pending pending={!regSupplied}>
                <p className="mt-0.5">
                  {reg.label} {reg.value}
                </p>
              </Pending>
            )}
          </div>
        </Container>
      </div>
    </footer>
  );
}
