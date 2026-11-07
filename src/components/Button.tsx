import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "text" | "inverse";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  /** md is 48px tall; lg is 56px, for primary tap targets on phones. */
  size?: "md" | "lg";
  /** Renders a link. Paths starting with "/" use client-side navigation. */
  href?: string;
  /** Opens an external link in a new tab. The text is read to screen readers only, e.g. "(opens in a new tab)". */
  newTab?: string;
  onClick?: () => void;
  /** Marks a link to the page being viewed. */
  current?: boolean;
  /** For a button that submits a form. Ignored for links. */
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

// No transitions: hover and press states change instantly. The section fade is the only motion.
const base =
  "inline-flex items-center justify-center gap-1 rounded-md font-medium leading-tight select-none aria-disabled:pointer-events-none aria-disabled:opacity-45";

const sizes = {
  md: "min-h-6 text-[1.0625rem]",
  lg: "min-h-7 text-[1.125rem]",
};

const variants: Record<ButtonVariant, string> = {
  // Clay is reserved for the single most important action on a screen.
  primary: `${base} px-3 py-1.5 bg-clay-deep text-white hover:bg-clay-deeper`,
  secondary: `${base} px-3 py-1.5 bg-teal text-white hover:bg-teal-deep`,
  outline: `${base} px-3 py-1.5 border border-teal text-teal hover:bg-teal-soft`,
  text: `${base} px-0.5 text-teal underline decoration-1 underline-offset-4 hover:decoration-2`,
  // For teal backgrounds, where the other styles lack contrast.
  inverse: `${base} px-3 py-1.5 bg-paper text-teal hover:bg-teal-soft`,
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  newTab,
  onClick,
  current,
  type = "button",
  disabled,
  className = "",
}: ButtonProps) {
  const classes = `${variants[variant]} ${sizes[size]} ${className}`;

  if (href && !disabled) {
    return href.startsWith("/") ? (
      <Link href={href} onClick={onClick} aria-current={current ? "page" : undefined} className={classes}>
        {children}
      </Link>
    ) : (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {newTab && <span className="sr-only"> {newTab}</span>}
      </a>
    );
  }

  return (
    // Some autofill and form-scanning tools (often in Microsoft Edge) add an fdprocessedid attribute to
    // buttons and fields before React hydrates. suppressHydrationWarning ignores attribute differences
    // on this element only; the same is done for the booking form's fields, the accordion and the header.
    <button
      suppressHydrationWarning
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      aria-disabled={disabled || undefined}
    >
      {children}
    </button>
  );
}
