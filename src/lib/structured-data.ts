// Schema.org structured data, built from the content files so it always matches the page.
// Stricter than the page: a fact appears here only once it has been confirmed.

import { isSupplied, openingWeek, seo, site, siteUrl, socialLinks, type Session } from "@/lib/content";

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
 * The practice as a Physician (a doctor's office in schema.org terms). Google needs an address for
 * this, so it is left out entirely until the clinic confirms the address.
 */
export function physicianJsonLd(): JsonLd | null {
  const { address, contact, doctor, hours } = site;
  if (!address.verified) return null;

  const url = siteUrl();
  const sameAs = socialLinks().map((s) => s.url);
  const hasGeo = isSupplied(address.latitude) && isSupplied(address.longitude);

  const data: JsonLd = {
    "@type": "Physician",
    "@id": clinicId(),
    name: site.clinicName,
    url: `${url}/`,
    medicalSpecialty: "https://schema.org/Pulmonary",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    employee: {
      "@type": "Person",
      name: doctor.displayName,
      jobTitle: seo.jobTitle,
      honorificSuffix: doctor.qualifications,
    },
  };

  if (isSupplied(doctor.photo)) data.image = `${url}${doctor.photo}`;
  if (isSupplied(contact.phoneTel)) data.telephone = contact.phoneDisplay;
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
export function websiteJsonLd(publisher: boolean): JsonLd {
  const url = siteUrl();
  return {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url: `${url}/`,
    name: site.clinicName,
    inLanguage: "en-IN",
    ...(publisher ? { publisher: { "@id": clinicId() } } : {}),
  };
}

/** The home page graph: the website, plus the practice once its address is confirmed. */
export function homeJsonLd(): JsonLd {
  const physician = physicianJsonLd();
  return {
    "@context": "https://schema.org",
    "@graph": physician ? [websiteJsonLd(true), physician] : [websiteJsonLd(false)],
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
