import { CopyButton } from "@/components/site/CopyButton";
import { PAPER } from "@/lib/media";

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii"];
const published = new Date(`${PAPER.published}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The paper drawn as a printed first page. */
export function PaperCover() {
  return (
    <div className="mx-cover">
      <small>{PAPER.journal} · 2026</small>
      <h3>{PAPER.title}</h3>
      <p>{PAPER.authors.join(", ")}</p>
      <hr />
      <p>
        {PAPER.affiliation} · Published {published} · {PAPER.licence}
      </p>
    </div>
  );
}

/** Full research section for /explained. */
export function Research() {
  return (
    <section className="mx-sec" id="research" aria-labelledby="mx-res-h">
      <div className="mx-paper container">
        <PaperCover />
        <div>
          <span className="eyebrow">Published research</span>
          <h2 id="mx-res-h">
            Beyond the clinic: how health systems <em className="acc">rebuild</em>.
          </h2>
          <p className="mx-lead">{PAPER.lead}</p>
          <ul className="mx-doms" aria-label="The seven determinant domains">
            {PAPER.domains.map((d, i) => (
              <li key={d}>
                <i aria-hidden="true">{ROMAN[i]}</i>
                {d}
              </li>
            ))}
          </ul>
          <p style={{ margin: 0, fontWeight: 600 }}>The proposed three-gate model</p>
          <ol className="mx-gates">
            {PAPER.gates.map((g) => (
              <li key={g.t}>
                <b>{g.t}</b>
                {g.d}
              </li>
            ))}
          </ol>
          <details className="mx-tx">
            <summary>Read the abstract</summary>
            <p>{PAPER.abstract}</p>
          </details>
          <div className="btns" style={{ marginTop: 22 }}>
            <a className="mx-pill p" href={PAPER.url} target="_blank" rel="noopener noreferrer">
              Read the paper on the journal site <span aria-hidden="true">↗</span>
            </a>
            <CopyButton value={PAPER.citation} label="Copy citation" />
          </div>
        </div>
      </div>
    </section>
  );
}

export const scholarlyArticleNode = (siteUrl: string) => ({
  "@type": "ScholarlyArticle",
  "@id": `${siteUrl}/explained/#research`,
  headline: PAPER.title,
  name: PAPER.title,
  datePublished: PAPER.published,
  url: PAPER.url,
  isAccessibleForFree: true,
  license: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
  author: [
    { "@id": `${siteUrl}/#dr-james` },
    ...PAPER.authors.slice(1).map((name) => ({ "@type": "Person", name })),
  ],
  isPartOf: {
    "@type": "Periodical",
    name: PAPER.journal,
    publisher: { "@type": "Organization", name: PAPER.publisher },
  },
  abstract: PAPER.abstract,
});
