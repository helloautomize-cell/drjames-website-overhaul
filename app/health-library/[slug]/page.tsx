import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shell/Breadcrumbs";
import { GuideCover } from "@/components/page/GuideCover";
import { GuideToc } from "@/components/page/GuideToc";
import { GuideProgress } from "@/components/page/GuideProgress";
import { GuideShare } from "@/components/page/GuideShare";
import { GuideConditionCard } from "@/components/page/GuideConditionCard";
import { GuideCard } from "@/components/page/GuideCard";
import { ClCard } from "@/components/page/ClusterGuides";
import { seriesMates } from "@/lib/clusters";
import { QuestionsToAsk } from "@/components/page/QuestionsToAsk";
import { ConditionRow } from "@/components/page/ConditionRow";
import { ReviewerBox } from "@/components/page/ReviewerBox";
import { FaqBlock } from "@/components/page/FaqBlock";
import { Icon } from "@/lib/icons";
import { BookPill } from "@/components/site/BookPill";
import { whatsappLink } from "@/lib/whatsapp";
import {
  IS_PROD,
  isPublished,
  postDoc,
  publishedPostMeta,
  withHeadingIds,
  unlinkUnpublished,
  isDraftPost,
} from "@/lib/content";
import { allConditions, conditionUrl } from "@/lib/conditions";
import {
  DRAFT_BAR,
  fmtDate,
  fmtDateLong,
  guideUrl,
  mainCondition,
  sortNewest,
  topicOf,
} from "@/lib/library";
import { site } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo";
import {
  pageMeta,
  JsonLd,
  breadcrumbNode,
  medicalWebPageNode,
  blogPostingNode,
  medicalConditionNode,
  faqPageNode,
  physicianNode,
  hospitalNode,
  practiceNode,
  websiteNode,
} from "@/lib/seo";

export function generateStaticParams() {
  return publishedPostMeta().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await postDoc(slug);
  if (!doc) return {};
  const meta = pageMeta(doc.title, doc.description ?? doc.standfirst, guideUrl(slug));
  // pageMeta ships the generic og card — keep the per-guide generated card
  const card = `${SITE_URL}${guideUrl(slug)}opengraph-image`;
  if (meta.openGraph) meta.openGraph.images = [card];
  meta.twitter = {
    card: "summary_large_image",
    title: doc.title,
    description: doc.description ?? doc.standfirst,
    images: [card],
  };
  return meta;
}

const domain = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = await postDoc(slug);
  if (!doc || (IS_PROD && (!isPublished(doc) || isDraftPost(doc)))) notFound();

  const live = new Set(publishedPostMeta().map((p) => p.slug));
  const { html, headings } = withHeadingIds(unlinkUnpublished(doc.html, live));
  const url = guideUrl(slug);
  const absUrl = `${SITE_URL}${url}`;
  const topic = topicOf(doc);
  const main = mainCondition(doc);
  const draft = !isPublished(doc);
  const published = fmtDate(doc.date);
  const updated = fmtDate(doc.updated);
  const reviewed = fmtDateLong(doc.reviewedOn);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Health Library", href: "/health-library/" },
    { label: topic.label, href: `/health-library/topic/${topic.id}/` },
    { label: doc.heading },
  ];

  const keepReading = sortNewest(
    publishedPostMeta().filter((p) => p.slug !== slug),
  )
    .sort((a, b) => Number(b.topic === doc.topic) - Number(a.topic === doc.topic))
    .slice(0, 2);

  const series = seriesMates(doc, publishedPostMeta());

  const moreConditions = doc.related.slice(1);

  return (
    <main id="main">
      <JsonLd
        graph={[
          websiteNode,
          physicianNode,
          hospitalNode,
          practiceNode,
          medicalWebPageNode(url, doc.heading, undefined, doc.reviewedOn ?? doc.lastReviewed),
          blogPostingNode({
            url,
            heading: doc.heading,
            description: doc.description ?? doc.standfirst,
            image: doc.image ?? `${url}opengraph-image`,
            datePublished: doc.date,
            dateModified: doc.updated,
            lastReviewed: doc.reviewedOn ?? doc.lastReviewed,
            citations: doc.sources,
            ...(main
              ? {
                  about: medicalConditionNode(
                    conditionUrl(main.slug),
                    main.title,
                    main.line,
                  ),
                }
              : {}),
          }),
          ...(doc.faqs.length ? [faqPageNode(url, doc.faqs)] : []),
          breadcrumbNode(crumbs, url),
        ]}
      />
      <GuideProgress />
      <article>
        {draft && (
          <div className="gd-draftbar" role="status">
            {DRAFT_BAR}
          </div>
        )}
        <header className="gd-head">
          <div className="container">
            <Breadcrumbs items={crumbs} />
            <span className="eyebrow">{topic.label}</span>
            <h1>{doc.heading}</h1>
            <p className="gd-stand">{doc.standfirst}</p>
            <div className="gd-byline">
              <Image
                src="/images/doctor/d04-headshot-160sq.jpg"
                alt=""
                width={40}
                height={40}
                className="gd-avatar"
              />
              <span className="gd-who">
                <b>
                  {isPublished(doc) ? "Written and reviewed by " : "Written by "}
                  <Link href={site.profileUrl}>{site.name}</Link>, {site.title}
                </b>
                <small className="num">
                  {updated
                    ? `Updated ${updated}`
                    : published
                      ? `Published ${published}`
                      : null}
                  {updated || published ? " · " : ""}
                  {reviewed ? `Reviewed by ${site.name} on ${reviewed} · ` : ""}
                  {doc.readingMinutes} min read
                </small>
              </span>
              {draft && <span className="draft-chip">Draft</span>}
              <GuideShare title={doc.heading} url={absUrl} />
            </div>
            <figure className="gd-coverfig">
              <GuideCover post={doc} sizes="(max-width: 1200px) 100vw, 1180px" priority />
              {(doc.imageCaption || doc.imageCredit) && (
                <figcaption>
                  {[doc.imageCaption, doc.imageCredit && `Photo: ${doc.imageCredit}`]
                    .filter(Boolean)
                    .join(". ")}
                </figcaption>
              )}
            </figure>
            <div className="gd-quick">
              <b>Quick answer</b>
              <p>{doc.quickAnswer}</p>
            </div>
          </div>
        </header>

        <div className="container gd-grid">
          <aside className="gd-side">
            <GuideToc items={headings}>
              <GuideConditionCard slug={doc.related[0]} />
            </GuideToc>
          </aside>

          <div className="gd-main">
            <details className="gd-toc-m">
              <summary>
                In this guide
                <Icon name="chevron" size={18} />
              </summary>
              <ol>
                {headings.map((h, i) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>
                      <i aria-hidden="true">{i + 1}</i>
                      <span>{h.text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            {(() => {
              const [before, after] = splitForCta(html);
              if (!after) return <div className="prose guide" id="gd-body" dangerouslySetInnerHTML={{ __html: html }} />;
              return (
                <div id="gd-body">
                  <div className="prose guide" dangerouslySetInnerHTML={{ __html: before }} />
                  <aside className="gd-midcta" aria-label="Book a consultation">
                    <div>
                      <b>Want this looked at properly?</b>
                      <p>
                        Dr. James sees adults{main ? ` with ${main.title.toLowerCase()}` : ""} at {site.hospital}, Al
                        Ghubrah. Bring your reports and questions, and leave with a clear plan.
                      </p>
                    </div>
                    <div className="gd-midcta-act">
                      <BookPill />
                      <a className="btn btn-gh" href={whatsappLink(doc.title)} target="_blank" rel="noopener">
                        Ask on WhatsApp
                      </a>
                    </div>
                  </aside>
                  <div className="prose guide" dangerouslySetInnerHTML={{ __html: after }} />
                </div>
              );
            })()}

            {doc.localSection && main && (
              <section className="gd-block gd-local" aria-labelledby="gd-local-h">
                <h2 id="gd-local-h">{topic.label} in Muscat: when to see an internist</h2>
                <p>
                  Dr. James Kumar Pallivathukkal, Specialist Internist and Head of
                  Internal Medicine, sees adults with {main.title.toLowerCase()} at{" "}
                  {site.hospital}, Al Ghubrah, by appointment.
                </p>
                <div className="cx-rows">
                  <ConditionRow condition={main} />
                  <Link className="cx-row" href={site.visitUrl}>
                    <span className="cx-row-ic" aria-hidden="true">
                      <Icon name="check" size={24} />
                    </span>
                    <b>Plan your visit</b>
                    <span className="cx-row-d">Where to go and what to bring</span>
                    <span className="cx-row-go" aria-hidden="true">
                      <Icon name="arrow" size={18} />
                    </span>
                  </Link>
                </div>
              </section>
            )}

            <QuestionsToAsk items={doc.questionsToAsk} heading={doc.heading} />

            <section className="gd-block gd-takeaways" aria-labelledby="gd-takeaways-h">
              <h2 id="gd-takeaways-h">Key takeaways</h2>
              <div className="gd-takeaways-panel">
                <ul>
                  {doc.keyTakeaways.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </section>

            <FaqBlock faqs={doc.faqs} heading="Common questions" />

            {doc.sources.length > 0 && (
              <section className="gd-block gd-sources" aria-labelledby="gd-sources-h">
                <h2 id="gd-sources-h">Sources</h2>
                <ol>
                  {doc.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.name}
                      </a>
                      <span className="gd-src-dom"> · {domain(s.url)}</span>
                    </li>
                  ))}
                </ol>
                <p className="gd-disclaimer">
                  This guide is for general information and does not replace a consultation.{" "}
                  <Link href="/editorial-policy/">Editorial and medical review policy</Link>
                </p>
              </section>
            )}

            <div className="gd-cta" style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: "28px 0" }}>
              <BookPill />
              <a className="btn btn-gh" href={whatsappLink(doc.title)} target="_blank" rel="noopener">
                Message on WhatsApp
              </a>
            </div>

            {isPublished(doc) ? <ReviewerBox lastReviewed={doc.reviewedOn} /> : null}

            {moreConditions.length > 0 && (
              <section className="gd-block gd-related" aria-labelledby="gd-related-h">
                <h2 id="gd-related-h">Related areas of expertise</h2>
                <div className="cx-rows">
                  {moreConditions.map((slug2, i) => {
                    const c = allConditions.find((x) => x.slug === slug2);
                    return c ? <ConditionRow key={slug2} condition={c} index={i} /> : null;
                  })}
                </div>
              </section>
            )}

            {series && series.length > 0 && (
              <section className="gd-block gd-series" aria-labelledby="gd-series-h">
                <h2 id="gd-series-h">More in this guide series</h2>
                <div className="cl-grid">
                  {series.map((p) => (
                    <ClCard key={p.slug} post={p} />
                  ))}
                </div>
              </section>
            )}

            {keepReading.length > 0 && (
              <section className="gd-block gd-keep" aria-labelledby="gd-keep-h">
                <h2 id="gd-keep-h">Keep reading</h2>
                <div className="gd-keep-grid">
                  {keepReading.map((p) => (
                    <GuideCard key={p.slug} post={p} />
                  ))}
                </div>
              </section>
            )}

            <GuideConditionCard slug={doc.related[0]} className="gd-condcard-m" />
          </div>
        </div>
      </article>
    </main>
  );
}

/** Split guide HTML so a booking prompt can sit mid-article: right after the
 *  "when to see a doctor / warning signs" section if the guide has one,
 *  otherwise after the middle section. Short guides are left alone. */
function splitForCta(html: string): [string, string] {
  const idx: number[] = [];
  const re = /<h2[\s>]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) idx.push(m.index);
  if (idx.length < 4) return [html, ""];
  const heads = idx.map((i) => html.slice(i, html.indexOf("</h2>", i)).replace(/<[^>]+>/g, "").toLowerCase());
  const hit = heads.findIndex((h) => /when (to|should)|see a doctor|red flag|warning sign|urgent|emergency/.test(h));
  let cut = hit >= 0 && hit + 1 < idx.length ? hit + 1 : Math.ceil(idx.length / 2);
  if (cut < 2) cut = 2;
  if (cut >= idx.length) return [html, ""];
  return [html.slice(0, idx[cut]), html.slice(idx[cut])];
}
