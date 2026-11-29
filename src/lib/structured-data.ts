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

const physicianId = () => `${siteUrl()}/#physician`;
const pulmonary = "https://schema.org/Pulmonary";

/**
 * Where the clinic is and how to reach it, shared by the clinic and the doctor's practice. Each fact
 * joins only once it is confirmed: the address once address.verified is true, the map position once
 * the address is verified and coordinates are supplied, hours once hours.confirmed is true.
 */
function locationFacts(): JsonLd {
  const { address, hours } = site;
  const data: JsonLd = {};
  const hasGeo = address.verified && isSupplied(address.latitude) && isSupplied(address.longitude);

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
  return data;
}

/**
 * The clinic as a MedicalClinic, with the doctor as its employee. Google needs an address for a local
 * listing, so it appears in local results only once address.verified is true.
 * No image: the doctor's photo is kept out of all schema (NMC guidelines; see CLIENT_TODO.md).
 */
export function clinicJsonLd(): JsonLd {
  const sameAs = socialLinks().map((s) => s.url);
  const data: JsonLd = {
    "@type": "MedicalClinic",
    "@id": clinicId(),
    name: site.clinicName,
    url: `${siteUrl()}/`,
    medicalSpecialty: pulmonary,
    ...locationFacts(),
    employee: {
      "@type": "Person",
      name: site.doctor.displayName,
      jobTitle: seo.jobTitle,
      honorificSuffix: site.doctor.qualifications,
      url: `${siteUrl()}/about`,
    },
  };
  if (sameAs.length > 0) data.sameAs = sameAs;
  return data;
}

/**
 * The doctor's practice as a Physician (in schema.org, "an individual physician or a physician's office",
 * an organisation rather than a person). Part of the clinic, at the same confirmed address.
 */
export function physicianJsonLd(): JsonLd {
  return {
    "@type": "Physician",
    "@id": physicianId(),
    name: site.doctor.displayName,
    url: `${siteUrl()}/about`,
    medicalSpecialty: pulmonary,
    ...locationFacts(),
    parentOrganization: { "@id": clinicId() },
  };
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

/** The home page graph: the website, the clinic and the doctor's practice. */
export function homeJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteJsonLd(), clinicJsonLd(), physicianJsonLd()],
  };
}

/** The /about graph: the doctor's practice and the clinic it belongs to. */
export function aboutJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [physicianJsonLd(), clinicJsonLd()],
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
