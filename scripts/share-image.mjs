// Makes public/share.jpg, the 1200×630 link preview for WhatsApp, Facebook and X on every page:
// the clinic's lung mark centred on the teal brand card, the clinic name, and the doctor line.
// No doctor photo (NMC guidelines). Text comes from content/seo.json → shareImage.
//   npm run share-image
// Re-run after changing that text or the logo, then rebuild.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");
const json = async (file) => JSON.parse(await readFile(join(root, file), "utf8"));
const [seo, site] = await Promise.all([json("content/seo.json"), json("content/site.json")]);
const fill = (s) => s.replaceAll("{doctor}", site.doctor.displayName);

const colours = { paper: "#F6F3EC", teal: "#0E4A55", tealSoft: "#DCE8E4", sage: "#9DBDAE" };

// The lung mark, cut from the full logo (its lettering is dark and would vanish on teal).
const mark = await sharp(join(root, "public/logo.png")).extract({ left: 0, top: 0, width: 290, height: 248 }).trim().png().toBuffer();
const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

const fontDir = join(root, "assets/og");
const [newsreader, interMedium] = await Promise.all([
  readFile(join(fontDir, "Newsreader-Medium-72.ttf")),
  readFile(join(fontDir, "Inter-Medium.ttf")),
]);

const card = h(
  "div",
  {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      background: colours.teal,
      color: colours.paper,
      textAlign: "center",
    },
  },
  h("img", { src: markSrc, height: 190, style: { height: 190 } }),
  h("div", { style: { display: "flex", marginTop: 36, fontFamily: "Newsreader", fontSize: 60, lineHeight: 1.1, letterSpacing: -0.5 } }, seo.shareImage.name),
  h("div", { style: { display: "flex", marginTop: 28, width: 72, height: 3, background: colours.sage } }),
  h("div", { style: { display: "flex", marginTop: 28, fontFamily: "Inter", fontSize: 32, color: colours.tealSoft } }, fill(seo.shareImage.line)),
);

const png = Buffer.from(
  await new ImageResponse(card, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Newsreader", data: newsreader, style: "normal", weight: 500 },
      { name: "Inter", data: interMedium, style: "normal", weight: 500 },
    ],
  }).arrayBuffer(),
);

const out = join(root, "public/share.jpg");
const info = await sharp(png).flatten({ background: colours.teal }).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
console.log(`public/share.jpg ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);
