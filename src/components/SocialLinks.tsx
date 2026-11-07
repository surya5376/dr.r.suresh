import type { ComponentType } from "react";
import { InstagramColorIcon, YouTubeColorIcon } from "@/components/icons";
import { footer, socialLinks } from "@/lib/content";

// In each platform's own colours, on white circles so they stand out clearly on the dark teal.
const socialIcons: Record<"youtube" | "instagram", ComponentType<{ className?: string }>> = {
  youtube: YouTubeColorIcon,
  instagram: InstagramColorIcon,
};

/** The clinic's social profiles as 48px round icons, for teal backgrounds. Links with no URL in site.json are left out. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const social = socialLinks();
  if (social.length === 0) return null;

  return (
    <ul className={`flex gap-1.5 ${className}`}>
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
  );
}
