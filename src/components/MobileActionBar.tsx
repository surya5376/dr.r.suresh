"use client";

import { useEffect, useState, type ComponentType } from "react";
import { NavigateIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export type BarAction = {
  key: "call" | "whatsapp" | "directions";
  label: string;
  href: string;
  /** Still a placeholder or unconfirmed: outlined, in review mode only. */
  pending: boolean;
  newTab?: string;
};

const icons: Record<BarAction["key"], ComponentType<{ className?: string }>> = {
  call: PhoneIcon,
  whatsapp: WhatsAppIcon,
  directions: NavigateIcon,
};

const columns = ["", "grid-cols-1", "grid-cols-2", "grid-cols-3"];

/**
 * Phones only: Call, WhatsApp and Directions, fixed to the bottom of the screen.
 * It steps aside when the footer comes into view, so the end of the page is never covered.
 */
export function MobileActionBar({ label, actions }: { label: string; actions: BarAction[] }) {
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (actions.length === 0) return null;

  return (
    <nav
      aria-label={label}
      hidden={footerInView}
      // Bottom padding keeps the buttons clear of the iPhone home indicator.
      className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className={`grid ${columns[actions.length]}`}>
        {actions.map((action, i) => {
          const Icon = icons[action.key];
          return (
            <li key={action.key} className={i > 0 ? "border-l border-ink/15" : ""}>
              <a
                href={action.href}
                {...(action.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`flex min-h-7 flex-col items-center justify-center gap-0.5 text-small font-medium text-teal hover:bg-teal-soft ${
                  action.pending ? "outline-2 -outline-offset-4 outline-[#E0B400] outline-dashed" : ""
                }`}
              >
                <Icon className="size-2.5" />
                {action.label}
                {action.newTab && <span className="sr-only"> {action.newTab}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
