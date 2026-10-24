import type { Metadata } from "next";
import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Conditions } from "@/components/Conditions";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Questions } from "@/components/Questions";
import { Visit } from "@/components/Visit";
import { VisitProcess } from "@/components/VisitProcess";
import { seo, shareDefaults, text } from "@/lib/content";
import { homeJsonLd } from "@/lib/structured-data";

const description = text(seo.home.description);

export const metadata: Metadata = {
  // "absolute" skips the layout's "· clinic name" suffix: this title already says who and where.
  title: { absolute: seo.home.title },
  description,
  alternates: { canonical: "/" },
  openGraph: { ...shareDefaults.openGraph, title: seo.home.title, description, url: "/" },
  twitter: { ...shareDefaults.twitter, title: seo.home.title, description },
};

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <About />
      <Conditions />
      <VisitProcess />
      <Booking />
      <Visit />
      <Questions />
    </main>
  );
}
