import { WhatsAppIcon } from "@/components/icons";

/**
 * A round WhatsApp button fixed to the bottom-right corner, from tablets up. Phones have the bottom
 * action bar instead. WhatsApp's darker green (#128C7E) keeps the white glyph at 4:1 contrast;
 * the brighter #25D366 would fall below the 3:1 minimum.
 */
export function FloatingWhatsApp({ href, label, newTab }: { href: string; label: string; newTab: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-3 bottom-3 z-30 hidden size-8 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-[0_6px_20px_rgb(0_0_0/0.2)] hover:bg-[#0f7569] md:flex"
    >
      <WhatsAppIcon className="size-4" />
      <span className="sr-only">
        {label} {newTab}
      </span>
    </a>
  );
}
