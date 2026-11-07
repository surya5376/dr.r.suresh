// Clinic photos. Each slot in content/gallery.json names a file; a photo saved in public/gallery
// under that name fills the slot. The folder is checked on every render rather than once at
// start-up, so with `npm run dev` a new photo shows on the next refresh. The live site picks it up
// on its next build.

import { existsSync } from "node:fs";
import { join } from "node:path";
import { gallery } from "@/lib/content";

const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

/** A gallery slot: src is the photo's web address, or null while the file has not been added. */
export type GallerySlot = { file: string; src: string | null; alt: string; caption: string };

export function gallerySlots(): GallerySlot[] {
  const dir = join(process.cwd(), "public/gallery");
  return gallery.photos.map(({ file, alt, caption }) => {
    const ext = EXTENSIONS.find((e) => existsSync(join(dir, file + e)));
    return { file, src: ext ? `/gallery/${file}${ext}` : null, alt, caption };
  });
}

/** Only the slots that have a photo. */
export function galleryPhotos(): (GallerySlot & { src: string })[] {
  return gallerySlots().filter((slot): slot is GallerySlot & { src: string } => slot.src !== null);
}
