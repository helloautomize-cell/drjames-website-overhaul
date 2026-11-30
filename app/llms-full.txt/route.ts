import { site } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo";
import {
  conditionMeta,
  conditionBodies,
  publishedPostMeta,
  unlinkUnpublishedMd,
  postBodies,
  type Faq,
} from "@/lib/content";
import { sortNewest } from "@/lib/library";

export const revalidate = 3600;

/**
 * llms-full.txt: the full text of the condition pages and published guides,
 * generated from the same markdown the site renders.
 */
const faqLines = (faqs: Faq[]) =>
  faqs
    .filter((f) => !f.q.includes("[CONFIRM") && !f.a.includes("[CONFIRM"))
    .flatMap((f) => [`### ${f.q}`, "", f.a, ""]);

export function GET() {
  const guides = sortNewest(publishedPostMeta());
  const live = new Set(guides.map((g) => g.slug));
  const cBodies = new Map(conditionBodies().map((c) => [c.slug, unlinkUnpublishedMd(c.body, live)]));
  const pBodies = new Map(postBodies().map((p) => [p.slug, unlinkUnpublishedMd(p.body, live)]));

  const lines: string[] = [
    `# ${site.name}: full content`,
    "",
    `> ${site.title} at ${site.hospital}, ${site.address.street}, ${site.address.city}, ${site.address.country}.`,
    `> Consultations: ${site.hours}; ${site.hoursClosed}. Appointments by phone (${site.phoneDisplay}) or WhatsApp (${site.whatsapp}).`,
    "",
    `Summary and page list: ${SITE_URL}/llms.txt`,
    "",
    "This content is general health education and does not replace a consultation. For an emergency, call 9999 or go to the nearest emergency department.",
    "",
    "# Conditions",
    "",
    ...conditionMeta().flatMap((c) => [
      `## ${c.heading}`,
      "",
      `Source: ${SITE_URL}/conditions/${c.slug}/`,
      "",
      c.intro,
      "",
      cBodies.get(c.slug) ?? "",
      "",
      ...faqLines(c.faqs),
    ]),
    "# Health Library guides",
    "",
    ...guides.flatMap((p) => [
      `## ${p.heading}`,
      "",
      `Source: ${SITE_URL}/health-library/${p.slug}/`,
      ...(p.reviewedOn ? [`Medically reviewed by ${site.name} on ${p.reviewedOn}`] : []),
      "",
      `Quick answer: ${p.quickAnswer}`,
      "",
      pBodies.get(p.slug) ?? "",
      "",
      ...faqLines(p.faqs),
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
