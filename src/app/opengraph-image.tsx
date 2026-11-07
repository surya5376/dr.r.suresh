import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { seo, site } from "@/lib/content";

// The share image for links on WhatsApp, Facebook, X and in search: 1200×630.
// Always the plain clinic card: the doctor's photo is kept out of sharing (NMC guidelines; see CLIENT_TODO.md).
export const alt = seo.shareImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static fonts: the image renderer cannot use the site's web fonts. Both are OFL licensed.
const fontDir = join(process.cwd(), "assets/og");
const [newsreader, interRegular, interMedium] = await Promise.all([
  readFile(join(fontDir, "Newsreader-Medium-72.ttf")),
  readFile(join(fontDir, "Inter-Regular.ttf")),
  readFile(join(fontDir, "Inter-Medium.ttf")),
]);

const colours = { ink: "#1E2B2F", paper: "#F6F3EC", teal: "#0E4A55", tealSoft: "#DCE8E4", sage: "#9DBDAE" };

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", background: colours.teal }}>
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 80px",
            width: 1040,
            color: colours.paper,
          }}
        >
          <div style={{ display: "flex", fontFamily: "Inter", fontWeight: 500, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: colours.sage }}>
            {seo.shareImage.eyebrow}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontFamily: "Newsreader", fontWeight: 500, fontSize: 72, lineHeight: 1.05, letterSpacing: -1 }}>
            {site.clinicName}
          </div>
          <div style={{ display: "flex", marginTop: 32, width: 72, height: 3, background: colours.sage }} />
          <div style={{ display: "flex", marginTop: 32, fontFamily: "Inter", fontWeight: 500, fontSize: 30 }}>
            {seo.shareImage.doctor}
          </div>
          <div style={{ display: "flex", marginTop: 8, fontFamily: "Inter", fontWeight: 400, fontSize: 28, color: colours.tealSoft }}>
            {seo.shareImage.place}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader, style: "normal", weight: 500 },
        { name: "Inter", data: interRegular, style: "normal", weight: 400 },
        { name: "Inter", data: interMedium, style: "normal", weight: 500 },
      ],
    },
  );
}
