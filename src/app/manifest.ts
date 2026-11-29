import type { MetadataRoute } from "next";
import { site, text } from "@/lib/content";
import { colours } from "@/lib/tokens";

/**
 * The web app manifest, served at /manifest.webmanifest and linked from every page's head by Next.js.
 * Icons: /icon.png (src/app/icon.png, 192px) and the 512px pair in public/icons, made by `npm run icons`.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: site.clinicName,
    short_name: site.doctor.displayName,
    description: text(site.description),
    lang: "en-IN",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: colours.paper,
    theme_color: colours.teal,
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
