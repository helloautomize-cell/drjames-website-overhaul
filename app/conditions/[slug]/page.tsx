import { InlineCta } from "@/components/site/InlineCta";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page/PageHero";
import { ArticleBody } from "@/components/page/ArticleBody";
import { Toc, BookCard } from "@/components/page/Aside";
import { ReviewerBox } from "@/components/page/ReviewerBox";
import { FaqBlock } from "@/components/page/FaqBlock";
import { RelatedConditions } from "@/components/page/RelatedConditions";
import { ConditionExplains } from "@/components/media/ConditionExplains";
import { ReelCard } from "@/components/media/ReelCard";
import { filmsForCondition } from "@/lib/media";
import {
  conditionDoc,
  conditionMeta,
  isPublished,
  IS_PROD,
  publishedPostMeta,
  withHeadingIds,
  unlinkUnpublished,
} from "@/lib/content";
import { CONDITION_ALT_NAMES, CONDITION_GUIDES } from "@/lib/condition-guides";
import { allConditions, conditionCoin, conditionPhoto } from "@/lib/conditions";
import { reasonForSlug } from "@/lib/booking-context";
import {
  pageMeta,
  SITE_URL,
  JsonLd,
  breadcrumbNode,
  medicalWebPageNode,
  medicalConditionNode,
  faqPageNode,
  physicianNode,
  hospitalNode,
  practiceNode,
  websiteNode,
} from "@/lib/seo";

export function generateStaticParams() {
  return conditionMeta().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await conditionDoc(slug);
  if (!doc) return {};
  return pageMeta(doc.title, doc.description, `/conditions/${slug}/`);
}

export default async function ConditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await conditionDoc(slug);
  if (!doc) notFound();

  const cond = allConditions.find((c) => c.slug === slug);
  const liveGuides = new Set(publishedPostMeta().map((p) => p.slug));
  const { html, headings } = withHeadingIds(unlinkUnpublished(doc.html, liveGuides));
  const url = `/conditions/${slug}/`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Areas of Expertise", href: "/conditions/" },
    { label: doc.heading },
  ];
  const toc = headings.filter((h) => h.id !== "when-to-get-help-straight-away");
  // Review claims (hero line, ReviewerBox, schema lastReviewed) only render once
  // the doctor's sign-off exists in front matter — the page still ships either way.
  const reviewed = isPublished(doc);
  const draft = !reviewed && !IS_PROD;
  const posts = publishedPostMeta();
  const film = filmsForCondition(slug)[0];
  const guideSlugs = [
    ...(doc.relatedPost ? [doc.relatedPost] : []),
    ...(CONDITION_GUIDES[slug] ?? []),
  ].filter((s, i, all) => all.indexOf(s) === i);
  const guides = guideSlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main id="main">
      {draft && (
        <div className="gd-draftbar" role="status">
          Draft, not reviewed by Dr. James
        </div>
      )}
      <JsonLd
        graph={[
          websiteNode,
          physicianNode,
          hospitalNode,
          practiceNode,
          medicalWebPageNode(
            url,
            doc.heading,
            { "@id": `${SITE_URL}${url}#condition` },
            doc.reviewedOn ?? doc.lastReviewed,
          ),
          medicalConditionNode(url, doc.heading, doc.description, CONDITION_ALT_NAMES[slug]),
          faqPageNode(url, doc.faqs),
          breadcrumbNode(crumbs, url),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        title={doc.heading}
        intro={doc.intro}
        coin={cond ? conditionCoin(cond) : undefined}
        img={{ ...conditionPhoto(slug), width: 1800, height: 1200 }}
        reason={reasonForSlug(slug)}
        reviewed={reviewed ? { lastReviewed: doc.reviewedOn } : undefined}
      />
      <div className="container">
        <div className="pg-grid">
          <div className="main">
            <ArticleBody html={html} />
            <InlineCta
              title={`Talk to Dr. James about ${doc.heading.toLowerCase()}`}
              text={`Dr. James sees adults for ${doc.heading.toLowerCase()} at the hospital in Al Ghubrah. Bring any reports you already have.`}
              topic={doc.heading}
            />
            <ConditionExplains slug={slug} heading={doc.heading} />
            <FaqBlock faqs={doc.faqs} />
            {reviewed ? <ReviewerBox lastReviewed={doc.reviewedOn} /> : null}
            <RelatedConditions slugs={doc.related} />
            {guides.length > 0 ? (
              <section className="prose" style={{ marginTop: 28 }} aria-labelledby="rel-guides-h">
                <h2 id="rel-guides-h">Guides from the Health Library</h2>
                <ul>
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/health-library/${g.slug}/`}>{g.heading}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
          <aside className="pg-aside">
            <BookCard />
            {film ? (
              <div className="mx-side-film">
                <ReelCard film={film} chip="Dr. James explains" />
              </div>
            ) : null}
            <Toc items={toc} />
          </aside>
        </div>
        <div style={{ paddingBottom: 64 }} />
      </div>
    </main>
  );
}
