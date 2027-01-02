import { InlineCta } from "@/components/site/InlineCta";
import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/shell/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { HeroPhone } from "@/components/media/HeroPhone";
import { FeatureFilm } from "@/components/media/FeatureFilm";
import { ReelCard } from "@/components/media/ReelCard";
import { ExplainerGallery } from "@/components/media/ExplainerGallery";
import { ExplainerStrip } from "@/components/media/ExplainerStrip";
import { Research, scholarlyArticleNode } from "@/components/media/Research";
import { site } from "@/lib/site-config";
import {
  EXPLAINERS,
  REVIEWS,
  TALKS,
  TOPICS,
  explainerSrc,
  filmBySlug,
  filmPoster,
  filmSrc,
  igUrl,
  ramadanSeason,
  FILMS,
} from "@/lib/media";
import { toItems } from "@/lib/media-items";
import {
  pageMeta,
  JsonLd,
  SITE_URL,
  breadcrumbNode,
  physicianNode,
  hospitalNode,
  practiceNode,
  websiteNode,
} from "@/lib/seo";

// the Ramadan band moves up by itself in season
export const revalidate = 86400;

const TITLE = "Dr. James explains: films, explainers and research";
const DESC =
  "Short films, visual explainers and published research from Dr. James Kumar Pallivathukkal, internist at Badr Al Samaa Royal Hospital, Muscat. Clear answers in plain language.";

export const metadata: Metadata = pageMeta(TITLE, DESC, "/explained/");

const crumbs = [{ label: "Home", href: "/" }, { label: "Explained" }];

const videoNode = (slug: string) => {
  const f = filmBySlug(slug);
  return {
    "@type": "VideoObject",
    "@id": `${SITE_URL}/explained/#film-${f.slug}`,
    name: f.title,
    description: f.summary,
    thumbnailUrl: `${SITE_URL}${filmPoster(f.slug)}`,
    contentUrl: `${SITE_URL}${filmSrc(f.slug)}`,
    uploadDate: f.date,
    duration: `PT${Math.floor(f.duration / 60)}M${Math.round(f.duration % 60)}S`,
    inLanguage: "en",
    ...(f.transcript ? { transcript: f.transcript } : {}),
    author: { "@id": `${SITE_URL}/#dr-james` },
  };
};

export default function ExplainedPage() {
  const items = toItems();
  const ramadan = toItems(EXPLAINERS.filter((x) => x.season === "ramadan"));
  const story = filmBySlug("diabetes-story");
  const habits = filmBySlug("small-habits");
  const shelf = [
    "small-habits",
    "what-insulin-does",
    "weight-is-treatable",
    "ramadan-with-diabetes",
  ].map(filmBySlug);
  const patients = filmBySlug("patients-share");
  const inSeason = ramadanSeason();
  const instagram = site.social.find((s) => s.id === "instagram");

  const ramadanBand = (
    <section
      className="mx-sec mx-ram mx-night"
      id="ramadan"
      aria-labelledby="mx-ram-h"
      data-header="dark"
    >
      <div className="mx-ramgrid container">
        <div>
          <span className="eyebrow">Ramadan</span>
          <h2
            id="mx-ram-h"
            style={{ fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.08, margin: "14px 0 16px" }}
          >
            Fasting safely with a <em className="acc">long-term condition</em>.
          </h2>
          <p className="mx-lead" style={{ marginBottom: 28 }}>
            Dr. James on fasting with diabetes, thyroid problems and high blood pressure: what to
            eat at suhoor and iftar, how much to drink, and when to break the fast.
          </p>
          <ReelCard film={filmBySlug("ramadan-with-diabetes")} />
        </div>
        <div>
          <ExplainerStrip items={ramadan} label="Ramadan explainers" variant="night" />
          <details className="mx-tx">
            <summary>Read the film transcript</summary>
            <p>{filmBySlug("ramadan-with-diabetes").transcript}</p>
          </details>
        </div>
      </div>
    </section>
  );

  return (
    <main id="main">
      <JsonLd
        graph={[
          websiteNode,
          physicianNode,
          hospitalNode,
          practiceNode,
          {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/explained/#webpage`,
            url: `${SITE_URL}/explained/`,
            name: TITLE,
            description: DESC,
            about: { "@id": `${SITE_URL}/#dr-james` },
          },
          ...FILMS.filter((f) => f.captions).map((f) => videoNode(f.slug)),
          scholarlyArticleNode(SITE_URL),
          breadcrumbNode(crumbs, "/explained/"),
        ]}
      />

      {/* hero */}
      <section className="mx-hero mx-night" aria-labelledby="mx-h1" data-header="dark">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="mx-hgrid">
            <div>
              <span className="eyebrow">Explained by Dr. James</span>
              <h1 id="mx-h1">
                Medicine, made <em className="acc">clear</em>, one question at a time.
              </h1>
              <p className="mx-lead">
                Short films, visual explainers and published research from {site.name}. Each one
                answers a question patients bring to his clinic in Muscat, in plain language.
              </p>
              <div className="btns">
                <a className="mx-pill p" href="#film">
                  Watch the films <span aria-hidden="true">→</span>
                </a>
                <a className="mx-pill" href="#topics">
                  Browse by topic
                </a>
              </div>
            </div>
            <div className="mx-stage">
              <div className="mx-fan a" aria-hidden="true">
                <Image
                  src={explainerSrc("DgKTvk_RDMc")}
                  alt=""
                  width={988}
                  height={1080}
                  sizes="300px"
                  priority
                />
              </div>
              <div className="mx-fan b" aria-hidden="true">
                <Image
                  src={explainerSrc("DgPICnnx6O2")}
                  alt=""
                  width={869}
                  height={1080}
                  sizes="300px"
                  priority
                />
              </div>
              <HeroPhone film={habits} />
            </div>
          </div>
          <div className="mx-proof">
            <div>
              <b>{EXPLAINERS.length}</b>
              <span>visual explainers, newest first</span>
            </div>
            <div>
              <b>{REVIEWS.rating}</b>
              <span>on Google, from {REVIEWS.count} patient reviews</span>
            </div>
            <div>
              <b>2026</b>
              <span>peer-reviewed scoping review published</span>
            </div>
            <div>
              <b>2021</b>
              <span>first public health talk, on COVID-19 vaccines</span>
            </div>
          </div>
        </div>
      </section>

      {inSeason ? ramadanBand : null}

      {/* featured film */}
      <section className="mx-sec" id="film" aria-label="Featured film">
        <div className="mx-film container">
          <FeatureFilm film={story} />
        </div>
      </section>

      {/* shelf */}
      <section
        className="mx-sec mx-night"
        id="films"
        aria-labelledby="mx-films-h"
        data-header="dark"
      >
        <div className="container">
          <div className="mx-head">
            <div>
              <span className="eyebrow">In his own words</span>
              <h2 id="mx-films-h">
                Short films, <em className="acc">under two minutes</em>.
              </h2>
            </div>
            <p className="mx-lead">
              Hover or tap to play. Sound stays off until you turn it on, and captions appear with
              it.
            </p>
          </div>
          <div className="mx-reels">
            {shelf.map((f, i) => (
              <ReelCard key={f.slug} film={f} auto={i === 0} quote={i > 0} />
            ))}
          </div>
          <details className="mx-tx" style={{ marginTop: 28 }}>
            <summary>Read the transcripts</summary>
            {shelf.map((f) => (
              <p key={f.slug}>
                <b style={{ color: "#fff" }}>{f.title}. </b>
                {f.transcript}
              </p>
            ))}
          </details>
        </div>
      </section>

      <ExplainerGallery items={items} topics={TOPICS} />
      <div className="container">
        <InlineCta
          title="Still have a question these videos didn't answer?"
          text="Every body is different. Dr. James can go through your own results and options in a consultation."
        />
      </div>

      {!inSeason ? ramadanBand : null}

      <Research />

      {/* teaching and speaking */}
      <section
        className="mx-sec"
        style={{ background: "var(--paper-2)", borderBlock: "1px solid var(--line)" }}
        aria-labelledby="mx-talks-h"
      >
        <div className="container">
          <div className="mx-head">
            <div>
              <span className="eyebrow">Teaching and speaking</span>
              <h2 id="mx-talks-h">
                Sharing what he knows, <em className="acc">since 2021</em>.
              </h2>
            </div>
          </div>
          <Reveal as="ol" className="mx-tl" threshold={0.1}>
            {TALKS.map((t, i) => (
              <li key={t.title} className="mx-ev mx-rv" style={{ transitionDelay: `${i * 90}ms` }}>
                <time>{t.date}</time>
                <b>
                  {t.href ? (
                    <a href={t.href} className="mx-link" style={{ border: 0, color: "inherit" }}>
                      {t.title}
                    </a>
                  ) : (
                    t.title
                  )}
                </b>
                <p>{t.body}</p>
                {t.img ? (
                  <Image
                    src={t.img.src}
                    alt={t.img.alt}
                    width={t.img.w}
                    height={t.img.h}
                    sizes="(max-width: 600px) 90vw, 240px"
                  />
                ) : null}
                {t.film ? <ReelCard film={filmBySlug(t.film)} chip="Event · 1:02" /> : null}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* patients */}
      <section className="mx-sec" id="patients" aria-labelledby="mx-pat-h">
        <div className="container">
          <div className="mx-head">
            <div>
              <span className="eyebrow">What patients say</span>
              <h2 id="mx-pat-h">
                What patients mention <em className="acc">most</em>.
              </h2>
            </div>
          </div>
          <div className="mx-pgrid">
            <Reveal className="mx-panel" threshold={0.3}>
              <div className="mx-rating">
                <b>{REVIEWS.rating}</b>
                <div>
                  <div
                    className="mx-stars"
                    role="img"
                    aria-label={`${REVIEWS.rating} out of 5 stars`}
                  >
                    ★★★★★
                  </div>
                  <span style={{ color: "var(--ink-2)", fontSize: 14 }}>
                    {REVIEWS.count} reviews on Google · {REVIEWS.checked}
                  </span>
                </div>
              </div>
              <ul className="mx-bars" aria-label="Topics patients mention most in their reviews">
                {REVIEWS.topics.map((r) => (
                  <li key={r.label}>
                    <span>{r.label}</span>
                    <i>
                      <s style={{ width: `${(r.n / REVIEWS.topics[0].n) * 100}%` }} />
                    </i>
                    <span>{r.n}</span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  margin: "24px 0 0",
                  fontSize: 13.5,
                  color: "var(--ink-2)",
                  borderTop: "1px solid var(--line)",
                  paddingTop: 14,
                }}
              >
                Topics and counts as Google groups them.{" "}
                <a
                  className="mx-link"
                  href={site.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the reviews on Google ↗
                </a>
              </p>
            </Reveal>
            <div className="mx-voices">
              <ReelCard film={patients} chip={`Patients · 2:25`} />
              <div>
                <span className="eyebrow">Patient voices</span>
                <h3>In their own words</h3>
                <p>
                  Patients of Dr. James at {site.hospital} talk about their care and how they feel
                  now. Shared with their permission. {patients.language}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* follow */}
      <section className="mx-sec mx-fsec" aria-labelledby="mx-follow-h">
        <div className="container">
          <div className="mx-head">
            <div>
              <span className="eyebrow">New every week</span>
              <h2 id="mx-follow-h">Follow along on Instagram</h2>
            </div>
            {instagram ? (
              <a
                className="mx-pill p"
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                @pallivathukkaljames <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
          <ul className="mx-follow">
            {items.slice(0, 6).map((x) => (
              <li key={x.id}>
                <a
                  href={igUrl(x.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${x.title}, on Instagram`}
                >
                  <Image
                    src={explainerSrc(x.id)}
                    alt=""
                    width={x.w}
                    height={x.h}
                    sizes="(max-width: 960px) 30vw, 200px"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
