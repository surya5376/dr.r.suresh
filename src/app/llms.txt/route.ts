import { conditions, formatTime, hasPlaceholder, isDraft, openingWeek, phoneDisplay, phoneHref, seo, services, site, siteIndexable, siteUrl, socialLinks } from "@/lib/content";

/** Leaves out any line still marked [DRAFT] or [CONFIRM], or holding a placeholder such as [HOURS]. */
const approved = (names: string[]) => names.filter((name) => !isDraft(name) && !/^\[CONFIRM/.test(name) && !hasPlaceholder(name));

/**
 * /llms.txt: a plain-text summary of the clinic for AI assistants (https://llmstxt.org), built from the
 * content files so it never disagrees with the site. Only approved facts: nothing marked [DRAFT] or
 * [CONFIRM]. The address and hours join once address.verified and hours.confirmed are true.
 * Prerendered at build time. Before launch it carries X-Robots-Tag: noindex, like every page.
 */
export function GET() {
  const url = siteUrl();
  const { address, doctor } = site;
  const social = { youtube: "YouTube", instagram: "Instagram" } as const;

  const lines: string[] = [
    `# ${site.clinicName}`,
    "",
    `> The clinic of ${doctor.displayName}, ${doctor.qualifications}, ${seo.jobTitle}, in ${address.locality}, ${address.region}, India.`,
    "",
    "## Contact",
    "",
  ];
  if (phoneHref()) lines.push(`- Phone and WhatsApp: ${phoneDisplay}`);
  if (address.verified) lines.push(`- Address: ${address.lines.join(", ")}`);
  if (site.hours.confirmed) {
    for (const { day, sessions } of openingWeek) {
      const times = sessions.map((s) => `${formatTime(s.opens)} to ${formatTime(s.closes)}`).join(", ");
      lines.push(`- ${day}: ${times || "Closed"}`);
    }
  }
  lines.push(`- [${seo.book.title}](${url}/book)`);

  lines.push("", `## ${services.heading}`, "", ...approved(services.items.map((s) => s.name)).map((name) => `- ${name}`));
  lines.push("", `## ${conditions.heading}`, "", ...approved(conditions.items.map((c) => c.name)).map((name) => `- ${name}`));

  lines.push(
    "",
    "## Pages",
    "",
    `- [${site.navigation[0].label}](${url}/)`,
    `- [${seo.services.title}](${url}/services)`,
    `- [${seo.about.title}](${url}/about)`,
    `- [${seo.whyUs.title}](${url}/why-us)`,
    `- [${seo.gallery.title}](${url}/gallery)`,
    `- [${seo.book.title}](${url}/book)`,
  );

  const links = socialLinks();
  if (links.length > 0) lines.push("", "## Elsewhere", "", ...links.map((s) => `- [${social[s.network]}](${s.url})`));

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      ...(siteIndexable ? {} : { "X-Robots-Tag": "noindex, nofollow" }),
    },
  });
}
