"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/icons";
import type { HeaderContent } from "@/lib/content";
// The clinic's logo, cropped to its artwork (1000×248). A static import gives Next its true size.
import logo from "../../public/logo.png";

type HeaderProps = {
  content: HeaderContent;
  /** tel: link, or null while the number is still a placeholder. */
  callHref: string | null;
};

const sectionId = (href: string) => href.split("#")[1] ?? "";

/** True once the page has scrolled at all. Watches a 1px marker at the very top of the page. */
function useScrolled() {
  const marker = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { marker, scrolled };
}

/** The section currently under the header, by id. Null on pages without those sections. */
function useActiveSection(ids: string[]): string | null {
  const pathname = usePathname();
  const [state, setState] = useState<{ pathname: string; id: string | null }>({ pathname, id: null });
  const key = ids.join(",");

  useEffect(() => {
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    // A band from just under the 80px header down to 45% of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // The last one in page order wins. When a link brings a section to the top, the previous
        // section's bottom edge still touches the band, and must not keep the highlight.
        setState({ pathname, id: sections.findLast((s) => visible.has(s.id))?.id ?? null });
      },
      { rootMargin: "-80px 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [key, pathname]);

  return state.pathname === pathname ? state.id : null;
}

/**
 * The clinic logo, linking home. The link carries the name for screen readers, so the image itself
 * is decorative (alt=""). 36px tall on phones so it fits beside Call and Menu; 56px on desktop.
 */
function Wordmark({ content, onClick }: { content: HeaderContent["wordmark"]; onClick?: () => void }) {
  return (
    <Link href="/" aria-label={content.homeLabel} onClick={onClick} className="flex items-center justify-self-start py-1">
      <Image
        src={logo}
        alt=""
        preload
        sizes="(width >= 64rem) 226px, (width >= 40rem) 194px, 146px"
        // object-contain keeps the logo's shape if a very narrow phone (320px) squeezes its column.
        className="h-[36px] w-auto object-contain object-left sm:h-6 lg:h-7"
      />
    </Link>
  );
}

export function Header({ content, callHref }: HeaderProps) {
  const { marker, scrolled } = useScrolled();
  const items = content.nav.items;
  const active = useActiveSection(items.map((item) => sectionId(item.href)));

  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Until the real number is supplied, "Call" leads to the Visit section, where contact details will live.
  const call = callHref ?? content.book.href;

  function openMenu() {
    dialog.current?.showModal();
    setMenuOpen(true);
    closeButton.current?.focus({ preventScroll: true });
  }

  function closeMenu() {
    dialog.current?.close();
  }

  // Runs for every way the sheet closes: Escape, the close button, or following a link.
  function handleClose() {
    setMenuOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  // The sheet only exists in the phone layout. Close it if the screen widens past that.
  useEffect(() => {
    const desktop = window.matchMedia("(width >= 64rem)");
    const onChange = () => {
      if (desktop.matches && dialog.current?.open) dialog.current.close();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const isActive = (href: string) => active !== null && sectionId(href) === active;

  return (
    <>
      <div ref={marker} aria-hidden className="pointer-events-none absolute top-0 left-0 h-px w-px" />

      {/* A faint hairline always separates the header from the page; it firms up once the page scrolls. */}
      <header
        className={`sticky top-0 z-40 h-10 border-b bg-paper ${scrolled ? "border-ink/20" : "border-ink/10"}`}
      >
        <Container className="grid h-full grid-cols-[1fr_auto] items-center gap-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-3">
          <Wordmark content={content.wordmark} />

          <nav aria-label={content.nav.label} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "true" : undefined}
                    className={`inline-flex min-h-6 items-center px-1.5 font-medium underline-offset-8 ${
                      isActive(item.href)
                        ? "text-teal underline decoration-2"
                        : "text-ink hover:underline hover:decoration-1"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 justify-self-end lg:gap-3">
            <a
              href={call}
              className="hidden min-h-6 items-center gap-1 px-1 font-medium text-teal underline-offset-4 hover:underline lg:inline-flex"
            >
              <PhoneIcon className="size-2.5" />
              {content.call.label}
            </a>
            <span className="hidden lg:block">
              <Button variant="secondary" href={content.book.href}>
                {content.book.label}
              </Button>
            </span>

            <a
              href={call}
              aria-label={content.call.ariaLabel}
              className="inline-flex size-6 items-center justify-center rounded-md text-teal hover:bg-teal-soft lg:hidden"
            >
              <PhoneIcon />
            </a>
            <button
              suppressHydrationWarning
              ref={trigger}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="inline-flex min-h-6 items-center gap-1 rounded-md px-1 font-medium text-ink hover:bg-teal-soft lg:hidden"
            >
              <MenuIcon />
              {content.menu.openLabel}
            </button>
          </div>
        </Container>
      </header>

      <dialog
        id="site-menu"
        ref={dialog}
        aria-label={content.menu.title}
        onClose={handleClose}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-paper p-0 text-ink"
      >
        <div className="flex min-h-full flex-col">
          <div className="border-b border-ink/15">
            <Container className="flex h-10 items-center justify-between gap-3">
              <Wordmark content={content.wordmark} onClick={closeMenu} />
              <button
                suppressHydrationWarning
                ref={closeButton}
                type="button"
                onClick={closeMenu}
                className="inline-flex min-h-6 items-center gap-1 rounded-md px-1.5 font-medium hover:bg-teal-soft"
              >
                <CloseIcon />
                {content.menu.closeLabel}
              </button>
            </Container>
          </div>

          <Container className="flex flex-1 flex-col pt-2 pb-4">
            <nav aria-label={content.nav.label}>
              <ul>
                {items.map((item) => (
                  <li key={item.href} className="border-b border-ink/15">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive(item.href) ? "true" : undefined}
                      className={`flex min-h-7 items-center py-1 font-serif text-h3 ${
                        isActive(item.href) ? "text-teal underline decoration-2 underline-offset-8" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto pt-6">
              <Button variant="secondary" size="lg" href={content.book.href} onClick={closeMenu} className="w-full">
                {content.book.label}
              </Button>
            </div>
          </Container>
        </div>
      </dialog>
    </>
  );
}
