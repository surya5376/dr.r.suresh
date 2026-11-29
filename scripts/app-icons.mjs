// Makes the 512px app icons listed in src/app/manifest.ts:
//   public/icons/icon-512.png      the lung mark on a transparent background ("any")
//   public/icons/maskable-512.png  the mark on the paper colour, inside the maskable safe zone
// The mark is cut from public/logo.png, as in scripts/share-image.mjs.
//   npm run icons
// Re-run after changing the logo, then rebuild.

import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");
const out = join(root, "public/icons");
const SIZE = 512;
const paper = "#F6F3EC"; // src/lib/tokens.ts → colours.paper

const mark = await sharp(join(root, "public/logo.png")).extract({ left: 0, top: 0, width: 290, height: 248 }).trim().png().toBuffer();

/** The mark scaled to fit a square box, centred on a SIZE×SIZE canvas. */
async function icon(box, background) {
  const fitted = await sharp(mark).resize(box, box, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: SIZE, height: SIZE, channels: 4, background } })
    .composite([{ input: fitted, gravity: "centre" }])
    .png();
}

await mkdir(out, { recursive: true });
// "any": a little breathing room at the edge.
await (await icon(Math.round(SIZE * 0.9), { r: 0, g: 0, b: 0, alpha: 0 })).toFile(join(out, "icon-512.png"));
// "maskable": launchers may crop to a circle of 80% diameter; a square fits inside it at 56% of the side.
await (await icon(Math.round(SIZE * 0.56), paper)).toFile(join(out, "maskable-512.png"));

console.log("Wrote public/icons/icon-512.png and public/icons/maskable-512.png");
