// Schema.org structured data, built from the content files so it always matches the page.
// Stricter than the page: a fact appears here only once it has been confirmed.

import { isSupplied, openingWeek, phoneDisplay, phoneHref, seo, site, siteUrl, socialLinks, type Session } from "@/lib/content";

type JsonLd = Record<string, unknown>;

const clinicId = () => `${siteUrl()}/#clinic`;

/** Opening hours, grouping days that share the same session into one entry. */
function openingHours(): JsonLd[] {
  const groups = new Map<string, { session: Session; days: string[] }>();
  for (const { day, sessions } of openingWeek) {
    for (const session of sessions) {
      const key = `${session.opens}-${session.closes}`;
      const group = groups.get(key) ?? { session, days: [] };
      group.days.push(`https://schema.org/${day}`);
      groups.set(key, group);
    }
  }
  return [...groups.values()].map(({ session, days }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days.length === 1 ? days[0] : days,
    opens: session.opens,
    closes: session.closes,
  }));
}

/**
 * The practice as a Physician (a doctor's office in schema.org terms). The address, map position
 * and hours join it only once the clinic confirms them. Google needs an address for a local listing.
 * No image: the doctor's photo is kept out of all schema (NMC guidelines; see CLIENT_TODO.md).
 */
export function physicianJsonLd(): JsonLd {
  const { address, doctor, hours } = site;

  const url = siteUrl();
  const sameAs = socialLinks().map((s) => s.url);
  const hasGeo = address.verified && isSupplied(address.latitude) && isSupplied(address.longitude);

  const data: JsonLd = {
    "@type": "Physician",
    "@id": clinicId(),
    name: site.clinicName,
    url: `${url}/`,
    medicalSpecialty: "https://schema.org/Pulmonary",
    employee: {
      "@type": "Person",
      name: doctor.displayName,
      jobTitle: seo.jobTitle,
      honorificSuffix: doctor.qualifications,
    },
  };

  if (address.verified) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    };
  }
  if (phoneHref()) data.telephone = phoneDisplay;
  if (hasGeo) data.geo = { "@type": "GeoCoordinates", latitude: Number(address.latitude), longitude: Number(address.longitude) };
  if (isSupplied(address.mapsPlaceUrl)) data.hasMap = address.mapsPlaceUrl;
  if (hours.confirmed) {
    const spec = openingHours();
    if (spec.length > 0) data.openingHoursSpecification = spec;
  }
  if (sameAs.length > 0) data.sameAs = sameAs;
  return data;
}

/** The website itself. No SearchAction: the site has no search. */
export function websiteJsonLd(): JsonLd {
  const url = siteUrl();
  return {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url: `${url}/`,
    name: site.clinicName,
    inLanguage: "en-IN",
    publisher: { "@id": clinicId() },
  };
}

/** The home page graph: the website and the practice. */
export function homeJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteJsonLd(), physicianJsonLd()],
  };
}

/** BreadcrumbList for an inner page: Home, then each page down to this one. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]): JsonLd {
  const url = siteUrl();
  const items = [{ name: site.navigation[0].label, path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

/** BlogPosting for a published post, from exactly what the page shows. */
export function blogPostingJsonLd(post: { path: string; title: string; description: string; date: string }): JsonLd {
  const url = `${siteUrl()}${post.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: "en-IN",
    author: { "@type": "Person", name: site.doctor.displayName },
    publisher: { "@id": clinicId() },
  };
}

/** FAQPage from exactly the questions shown on the page. */
export function faqJsonLd(items: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
