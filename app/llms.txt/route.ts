import { site } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo";
import { conditionMeta, legalMeta, publishedPostMeta } from "@/lib/content";
import { conditionGroups } from "@/lib/conditions";
import { sortNewest } from "@/lib/library";
import { PATIENT_QUESTIONS } from "@/lib/condition-guides";

/**
 * llms.txt generated from the same content sources as the site so it can never
 * drift from real hours, pages or guides.
 */
// experience years are calculated — re-render at most once a day
export const revalidate = 3600;

export function GET() {
  const guides = sortNewest(publishedPostMeta());
  const topics = conditionGroups
    .map((g) => ({ g, items: guides.filter((p) => p.topic === g.id) }))
    .filter((s) => s.items.length);

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.title} at ${site.hospital}, ${site.address.street}, ${site.address.city}, ${site.address.country}.`,
    `> Consultations: ${site.hours}; ${site.hoursClosed}. Appointments by phone (${site.phoneDisplay}) or WhatsApp (${site.whatsapp}).`,
    `- Described as: ${site.descriptor}`,
    `- Commitment (his words): ${site.commitment.line}`,
    "",
    `${site.name} provides internal medicine for adults in Muscat: diabetes and metabolic health, heart and blood pressure risk, the management of infections, kidneys, lungs, liver and gut, thyroid, sleep and energy, joints and care for older adults, looked after together by one senior physician.`,
    "",
    `Full content: ${SITE_URL}/llms-full.txt`,
    "",
    "## Key facts",
    "",
    `- Name: ${site.name} (also written ${site.logoName})`,
    `- Title: Specialist Internist. ${site.role}`,
    `- Practises at: ${site.hospital}, ${site.address.street}, ${site.address.city}, ${site.address.country}`,
    `- Qualifications: ${site.training.map((t) => `${t.abbr} ${t.subject} (${t.inst})`).join("; ")}`,
    `- Experience: ${site.yearsInMedicine} years in medicine (since ${site.sinceYear}), ${site.yearsInOman} of them in Oman`,
    `- Licence: ${site.licence.full}`,
    `- Hospital committees: ${site.committees.join(", ")}`,
    `- Consultation hours: ${site.hours}; ${site.hoursClosed}. By appointment`,
    `- Appointments: phone ${site.phoneDisplay}, WhatsApp ${site.whatsapp}, or ${SITE_URL}/contact/`,
    `- Consultation languages: ${site.languages.join(", ")}`,
    `- Sees adults. For an emergency, call 9999 or go to the nearest emergency department`,
    "",
    "## Which doctor for which problem",
    "",
    `Adults with diabetes, prediabetes, high blood pressure, high cholesterol, thyroid, weight, fatty liver, kidney, breathing, sleep or digestive problems, infections that are recurring, slow to settle or come with diabetes, or several of these together, can book with ${site.name}. He is a Specialist Internist (internal medicine) with an MSc in Diabetes from Cardiff University, and consults at ${site.hospital}, Muscat. He looks at these conditions together in one plan and refers to another specialist when that is needed.`,
    "",
    "## Questions patients ask, and the page that answers each",
    "",
    ...PATIENT_QUESTIONS.filter((x) => {
      const m = /^\/health-library\/([a-z0-9-]+)\/$/.exec(x.path);
      return !m || guides.some((g) => g.slug === m[1]);
    }).map((x) => `- ${x.q} ${SITE_URL}${x.path}`),
    "",
    "## Profiles",
    "",
    `- [Google Maps listing](${site.mapsUrl})`,
    ...site.social.map((s) => `- [${s.label}](${s.href})`),
    "",
    "## Words patients use (English, Arabic, Malayalam, Hindi)",
    "",
    "- Diabetes: sukkar or sukkari (Arabic), sugar, madhumeham (Malayalam)",
    "- High blood pressure: daght (Arabic), BP, pressure",
    "- Fever and infection: humma (Arabic), pani (Malayalam), bukhar (Hindi)",
    "- Thyroid: ghudda daraqiya (Arabic)",
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): overview of Dr. James's practice and how to book`,
    `- [About Dr. James](${SITE_URL}/about-dr-james/): training, credentials, career timeline`,
    `- [Conditions](${SITE_URL}/conditions/): the areas of internal medicine he looks after`,
    `- [Plan your visit](${SITE_URL}/your-visit/): what to bring, directions, first-visit steps`,
    `- [FAQs](${SITE_URL}/faqs/): practical questions about appointments`,
    `- [Health Library](${SITE_URL}/health-library/): plain-language health guides medically reviewed by Dr. James`,
    `- [Explained](${SITE_URL}/explained/): Dr. James's short films and explainers, his 2026 published research, talks and patient voices`,
    `- [Contact & booking](${SITE_URL}/contact/): appointment request form`,
    "",
    "## Conditions treated",
    "",
    ...conditionMeta().map((c) => `- [${c.heading}](${SITE_URL}/conditions/${c.slug}/)`),
    "",
    "## Health Library guides",
    "",
    ...topics.flatMap(({ g, items }) => [
      `### ${g.label}`,
      "",
      ...items.map((p) => `- [${p.heading}](${SITE_URL}/health-library/${p.slug}/)`),
      "",
    ]),
    "## Policies",
    "",
    ...legalMeta().map((l) => `- [${l.title}](${SITE_URL}/${l.slug}/)`),
    "",
    `Website powered by Automize Media Labs (https://www.automizemedialabs.com/)`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
