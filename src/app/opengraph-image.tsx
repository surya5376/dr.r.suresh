import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, isSupplied, seo, site } from "@/lib/content";

// The share image for links on WhatsApp, Facebook, X and in search: 1200×630.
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

/** The doctor's photo from /public as a data URL, or null until it is supplied. */
async function photoDataUrl(): Promise<string | null> {
  const photo = site.doctor.photo;
  if (!isSupplied(photo)) return null;
  const type = extname(photo).toLowerCase() === ".png" ? "image/png" : "image/jpeg";
  const data = await readFile(join(process.cwd(), "public", photo), "base64");
  return `data:${type};base64,${data}`;
}

const colours = { ink: "#1E2B2F", paper: "#F6F3EC", teal: "#0E4A55", tealSoft: "#DCE8E4", sage: "#9DBDAE" };

// With a photo: text on solid teal at the left, photo in the right 480px (close to the hero's 4:5).
const PHOTO_WIDTH = 480;

export default async function Image() {
  const photo = await photoDataUrl();

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", background: colours.teal }}>
        {photo && (
          // The photo takes the right of the frame, so the face never sits under the clinic name.
          // next/image does not work inside ImageResponse; a plain <img> is required here.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={PHOTO_WIDTH}
            height={size.height}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: PHOTO_WIDTH,
              height: size.height,
              objectFit: "cover",
              objectPosition: hero.portrait.focus,
            }}
          />
        )}
        {photo && (
          // A short teal fade where the photo meets the text panel.
          <div
            style={{
              position: "absolute",
              top: 0,
              left: size.width - PHOTO_WIDTH,
              width: 160,
              height: size.height,
              display: "flex",
              background: "linear-gradient(90deg, rgba(14,74,85,1) 0%, rgba(14,74,85,0) 100%)",
            }}
          />
        )}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 80px",
            width: photo ? size.width - PHOTO_WIDTH + 40 : 1040,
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
