import { InlineCta } from "@/components/site/InlineCta";
import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shell/Breadcrumbs";
import { BookButton } from "@/components/BookButton";
import { Confirm } from "@/components/Confirm";
import { Reveal } from "@/components/site/Reveal";
import { TimelineFill } from "@/components/sections/TimelineFill";
import { Icon } from "@/lib/icons";
import { CopyButton } from "@/components/site/CopyButton";
import { PaperCover, scholarlyArticleNode } from "@/components/media/Research";
import { PAPER } from "@/lib/media";
import { site, experience } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { conditionGroups } from "@/lib/conditions";
import {
  pageMeta,
  JsonLd,
  SITE_URL,
  breadcrumbNode,
  profilePageNode,
  physicianNode,
  hospitalNode,
  practiceNode,
  websiteNode,
} from "@/lib/seo";

// experience years are calculated — re-render at most once a day so they
// roll over on 1 January without a rebuild
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const exp = experience();
  return pageMeta(
    "About Dr. James Kumar Pallivathukkal, Internist in Muscat",
    `${site.descriptor}. ${exp.inMedicine} years in medicine, MSc Diabetes (Cardiff); ${site.roleShort} at ${site.hospital}, Muscat.`,
    "/about-dr-james/",
    { ogType: "profile" },
  );
}

const crumbs = [{ label: "Home", href: "/" }, { label: "About Dr. James" }];

const TIMELINE: { yr: string; now?: boolean; title: string; body: string }[] = [
  {
    yr: "2007",
    title: "Specialist Physician, MBBM Hospital",
    body: "Kothamangalam, Kerala, 2007 to 2012. Clinical lead for the ICU and emergency room; health education programmes.",
  },
  {
    yr: "2012",
    title: "Internal Medicine Specialist, Atlas-NMC Hospital",
    body: "Muscat, 2012 to 2022. Led intensive care operations, and served as Director of COVID‑19 operations across three hospitals during the pandemic.",
  },
  {
    yr: "2022",
    now: true,
    title: "Head of Internal Medicine and Head of Quality Control",
    body: "Badr Al Samaa Royal Hospital, Muscat, since 2022.",
  },
  {
    yr: "2025",
    title: "Diabetes screening record",
    body: "Associated with a Guinness World Records achievement for maximum diabetes patient screening at Badr Al Samaa Royal Hospital, 2025.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <JsonLd
        graph={[
          websiteNode,
          physicianNode,
          scholarlyArticleNode(SITE_URL),
          hospitalNode,
          practiceNode,
          profilePageNode("/about-dr-james/", "About Dr. James Kumar Pallivathukkal"),
          breadcrumbNode(crumbs, "/about-dr-james/"),
        ]}
      />

      <header className="ab-hero">
        <div className="ab-hero-img">
          <Image
            src="/images/doctor/d01-hero-2400w.jpg"
            alt="Dr. James Kumar Pallivathukkal standing in a hospital lobby"
            fill
            sizes="100vw"
            priority
          />
        </div>
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="ab-hero-grid">
            <div className="ab-hero-txt">
              <div className="ab-name-band">
                <p className="eyebrow">Specialist Internist</p>
                <h1>
                  Dr.&nbsp;James Kumar <br />
                  Pallivathukkal
                </h1>
              </div>
              <p className="ab-role">
                {site.descriptor} · {site.roleShort}, {site.hospital}
              </p>
              <div className="ab-cta">
                <BookButton href={site.bookUrl} />
                <a className="cx-btn cx-btn-o" href={site.phoneTel}>
                  <Icon name="phone" size={18} /> Call +968&nbsp;9751&nbsp;0975
                </a>
                <span className="ab-cta-note">By appointment only</span>
              </div>
              <div className="ab-proof">
                <div>
                  <b>{site.yearsInMedicine} years</b>
                  <span>
                    in medicine since {site.sinceYear}, {site.yearsInOman} of them in Oman
                  </span>
                </div>
                <div>
                  <b>MD 2007</b>
                  <span>Internal Medicine, Manipal</span>
                </div>
                <div>
                  <b>MSc Diabetes</b>
                  <span>Cardiff University, UK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <Reveal as="section" className="ab-sec ab-words ab-fade" aria-labelledby="ab-words-h">
        <div className="container">
          <div className="ab-inner ab-words-grid">
            <figure className="ab-words-fig">
              <Image
                src="/images/doctor/d12-candid-1600h.jpg"
                alt="Dr. James smiling, stethoscope around his neck"
                width={1122}
                height={1402}
                sizes="(max-width: 900px) 100vw, 380px"
              />
            </figure>
            <div>
              <h2 id="ab-words-h" className="sr-only">
                In my words
              </h2>
              <blockquote className="ab-quote">
                <span className="ab-qm" aria-hidden="true">&ldquo;</span>
                {site.reflection}
                <cite>{site.name}</cite>
              </blockquote>
              <p>
                I am Dr.&nbsp;James, a specialist internist. I lead the Internal Medicine
                department and Quality Control at Badr Al Samaa Royal Hospital in Muscat. I
                oversee outpatient services and contributes to inpatient care, emergency and
                ICU services, clinical governance and patient safety.
              </p>
              <p>
                I enjoy health education and teaching. I have worked on health education
                programmes, and I like patients to leave knowing what their results mean and why
                each step of the plan exists.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="container">
        <Reveal as="section" className="ab-panel ab-fade" aria-labelledby="ab-train-h" threshold={0.15}>
          <div className="ab-panel-h">
            <h2 id="ab-train-h">Training</h2>
            <p>Every line is a checkable fact.</p>
          </div>
          <div className="ab-train">
            <ul className="ab-ledger" aria-label="Qualifications">
              {site.training.map((r, i) => (
                <li
                  className={`ab-lrow${r.featured ? " feat" : ""}`}
                  key={r.abbr}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <span className="ab-abbr">{r.abbr}</span>
                  <span className="ab-ltx">
                    <b>{r.subject}</b>
                    {r.featured ? <span className="ab-ltag">UK master&rsquo;s degree</span> : null}
                    <span className="ab-inst-m">
                      {r.inst}
                    </span>
                  </span>
                  <span className="ab-inst">
                    {r.inst}
                  </span>
                </li>
              ))}
              <li
                className="ab-lrow ab-licence-row"
                style={{ "--i": site.training.length } as React.CSSProperties}
              >
                <span className="ab-licence-label">MOH licence</span>
                <span className="ab-ltx">
                  <b>No. {site.licence.number}</b>
                  <span className="ab-inst-m">
                    {site.licence.authority} · {site.licence.specialty}
                  </span>
                </span>
                <span className="ab-inst">
                  {site.licence.authority} · {site.licence.specialty}
                </span>
              </li>
            </ul>
            <figure className="ab-cert ab-photo">
              <Image
                src="/images/doctor/dr-james-certificate.jpg"
                alt="Dr. James holding his Guinness World Records certificate"
                width={1037}
                height={767}
                sizes="(max-width: 900px) 0px, 33vw"
              />
            </figure>
          </div>
          <details className="ab-ft">
            <summary>
              <Icon name="chevron" size={20} className="ab-ft-chev" />
              Further training <span className="ab-ft-n">({site.furtherTraining.length})</span>
            </summary>
            <ul>
              {site.furtherTraining.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="ab-member">

            </p>
          </details>
        </Reveal>
      </div>

      <Reveal as="section" className="ab-sec ab-fade" aria-labelledby="ab-career-h" threshold={0.15}>
        <div className="container">
          <div className="ab-inner">
            <h2 id="ab-career-h">Career</h2>
            <TimelineFill>
              {TIMELINE.map((t) => (
                <li key={t.title} className={`hit${t.now ? " now" : ""}`}>
                  <span className="yr">
                    {t.yr}
                    {t.now ? <em>Now</em> : null}
                  </span>
                  <span className="dot" />
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </div>
                </li>
              ))}
            </TimelineFill>
            <p className="ab-else">
              Elsewhere:
              {site.social.map((s) => (
                <Fragment key={s.id}>
                  <i className="ab-mid" aria-hidden="true">
                    ·
                  </i>
                  <a
                    className="soc-l"
                    href={s.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`Dr. James on ${s.label} (opens in a new tab)`}
                  >
                    {s.label}
                  </a>
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="container">
        <InlineCta
          title="Want to be seen by Dr. James?"
          text="He consults adults with diabetes, thyroid, heart-risk, infections and other medical problems at the hospital in Al Ghubrah."
        />
      </div>
      <Reveal as="section" className="ab-sec ab-sec-t ab-fade" aria-labelledby="ab-infect-h" threshold={0.15}>
        <div className="container">
          <div className="ab-inner">
            <h2 id="ab-infect-h">Management of infections</h2>
            <p className="ab-sub">
              From a stubborn urine infection to a fever that will not settle, Dr.&nbsp;James finds
              the cause first, then chooses the treatment that fits it.
            </p>
            <ul className="ab-com">
              <li>
                <b>The right treatment for the right germ</b>
                <span>
                  Tests when they change the decision, antibiotics only when they are needed, and a
                  clear plan for how long.
                </span>
              </li>
              <li>
                <b>Infections alongside diabetes and other conditions</b>
                <span>
                  Sugar, kidneys and long-term medicines are looked after in the same plan, so
                  infections settle and stay away.
                </span>
              </li>
              <li>
                <b>Experience where it matters most</b>
                <span>
                  Led ICU and COVID-19 care across three hospitals, and serves on the Infection
                  Control Committee at {site.hospital}.
                </span>
              </li>
            </ul>
            <Link className="link" style={{ marginTop: 24 }} href="/conditions/fevers-and-infections/">
              Fevers and infections <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="ab-sec ab-sec-t ab-fade" aria-labelledby="ab-lead-h" threshold={0.15}>
        <div className="container">
          <div className="ab-inner">
            <h2 id="ab-lead-h">Leadership and quality</h2>
            <p className="ab-sub">
              Beyond the clinic, Dr.&nbsp;James serves on hospital committees at{" "}
              {site.hospital}.
            </p>
            <div className="ab-lead-grid">
              <ul className="ab-com">
                {site.committees.map((c) => (
                  <li key={c}>
                    <b>{c}</b>
                    <span>{site.hospital}</span>
                  </li>
                ))}
              </ul>
              <figure className="ab-lead-fig">
                <Image
                  src="/images/doctor/d11-leadership-1200w.jpg"
                  alt="Dr. James in his office at Badr Al Samaa Royal Hospital"
                  width={1800}
                  height={1200}
                  sizes="(max-width: 900px) 100vw, 42vw"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="ab-sec ab-sec-t ab-fade" aria-labelledby="ab-research-h" threshold={0.15}>
        <div className="container">
          <div className="ab-inner mx-abpaper">
            <PaperCover />
            <div>
              <h2 id="ab-research-h">Published research</h2>
              <p className="ab-sub">{PAPER.lead}</p>
              <div className="btns" style={{ marginTop: 22 }}>
                <a className="mx-pill p" href={PAPER.url} target="_blank" rel="noopener noreferrer">
                  Read the paper <span aria-hidden="true">↗</span>
                </a>
                <Link className="mx-pill" href="/explained/#research">
                  The findings, explained
                </Link>
                <CopyButton value={PAPER.citation} label="Copy citation" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="ab-sec ab-sec-t ab-fade" aria-labelledby="ab-looks-h" threshold={0.15}>
        <div className="container">
          <div className="ab-inner">
            <h2 id="ab-looks-h" className="ab-h-sm">
              What I look after
            </h2>
            <p className="ab-groups">
              {conditionGroups.map((g, i) => (
                <span key={g.id}>
                  {i > 0 && (
                    <i className="ab-dia" aria-hidden="true" />
                  )}
                  <Link href={`${site.conditionsUrl}#g-${g.id}`}>{g.label}</Link>
                </span>
              ))}
            </p>
            <Link className="cx-btn cx-btn-p" href={site.conditionsUrl}>
              See all areas of expertise
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="ab-sec ab-sec-t ab-fade" aria-labelledby="ab-visit-h" threshold={0.15}>
        <div className="container">
          <div className="ab-inner">
            <h2 id="ab-visit-h">Visit and book</h2>
            <div className="ab-visit">
              <ul>
                <li>
                  <Icon name="pin" size={20} />
                  <span>
                    {site.address.hospital}, {site.address.street}, {site.address.city}{" "}
                    <a className="ab-maps" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                      Open in Google Maps
                    </a>
                  </span>
                </li>
                <li>
                  <Icon name="phone" size={20} />
                  <span>
                    Calls and WhatsApp by appointment only: +968&nbsp;9751&nbsp;0975
                  </span>
                </li>
                <li>
                  <Icon name="check" size={20} />
                  <span>
                    Patients come from across Oman.
                  </span>
                </li>
              </ul>
              <div className="ab-visit-btns">
                <BookButton label="Book" href={site.bookUrl} />
                <a className="cx-btn cx-btn-o" href={whatsappLink("a consultation")} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="container">
        <div className="ab-inner" style={{ paddingBottom: 96 }} />
      </div>
    </main>
  );
}
