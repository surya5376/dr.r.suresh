import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileActionBar, type BarAction } from "@/components/MobileActionBar";
import { directions, footer, header, phoneHref, shareDefaults, site, siteIndexable, siteUrl, text, whatsappHref } from "@/lib/content";
import { reviewMode } from "@/lib/review";
import "./globals.css";

// Variable fonts: Newsreader's optical-size axis gives large headings its finer display cut.
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  // Italic is for pull lines only.
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  // Makes share images, canonical links and the sitemap absolute. Set site.url (or SITE_URL) before launch.
  metadataBase: new URL(siteUrl()),
  title: { default: site.clinicName, template: `%s · ${site.clinicName}` },
  description: text(site.description),
  ...shareDefaults,
  // Before launch (site.json → SITE_INDEXABLE false) every page is kept out of search. A page that sets
  // its own robots replaces this, so those pages also follow siteIndexable (see /blog).
  ...(siteIndexable ? {} : { robots: { index: false, follow: false } }),
};

// "cover" lets the page use the full iPhone screen; safe-area insets in the CSS keep content clear of the notch and home bar.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Call, WhatsApp and Directions for the phone action bar. One with no real link appears only in review mode. */
function barActions(): BarAction[] {
  const call = phoneHref();
  const whatsapp = whatsappHref(footer.actionBar.whatsappMessage);
  const route = directions();
  const actions: BarAction[] = [
    { key: "call", label: footer.actionBar.call, href: call ?? "/#map", pending: call === null },
    { key: "whatsapp", label: footer.actionBar.whatsapp, href: whatsapp ?? "/book", pending: whatsapp === null },
    // Directions always has a link; until the address is confirmed it only gets the review outline.
    { key: "directions", label: footer.actionBar.directions, href: route.href, pending: route.pending, newTab: footer.newTab },
  ];
  const missing = (a: BarAction) => a.key !== "directions" && a.pending;
  return actions
    .filter((a) => reviewMode || !missing(a))
    .map((a) => ({ ...a, pending: reviewMode && a.pending }));
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${newsreader.variable} ${inter.variable}`}>
      <body>
        {/* Every page's <main> carries id="main" so this link has somewhere to land. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-6 focus:items-center focus:rounded-md focus:bg-teal focus:px-3 focus:font-medium focus:text-white"
        >
          {header.skipLink}
        </a>
        <Header content={header} items={site.navigation} callHref={phoneHref()} />
        {children}
        <Footer />
        <MobileActionBar label={footer.actionBar.label} actions={barActions()} />
        {whatsappHref() && (
          <FloatingWhatsApp
            href={whatsappHref(footer.actionBar.whatsappMessage) ?? ""}
            label={footer.floatingWhatsapp}
            newTab={footer.newTab}
          />
        )}
      </body>
    </html>
  );
}
