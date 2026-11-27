import { site } from "@/lib/site-config";
import { Reveal } from "@/components/site/Reveal";

const LineGlyph = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 10h3l2-4 4 8 2-4h5" />
  </svg>
);

/** Dr. James's commitment band, in his own words. */
export function Commitment() {
  return (
    <section className="cmtt" aria-labelledby="cmtt-h">
      <div className="container">
        <div className="cmtt-head">
          <span className="cmtt-eyebrow">{site.commitment.eyebrow}</span>
          <h2 id="cmtt-h">{site.commitment.heading}</h2>
          <span className="cmtt-rule" aria-hidden="true" />
        </div>
        <Reveal as="ul" className="cmtt-list" threshold={0.2}>
          {site.commitment.items.map((item) => (
            <li key={item.title}>
              <span className="cmtt-mark">
                <LineGlyph />
              </span>
              <div className="cmtt-copy">
                <p className="cmtt-title">{item.title}</p>
                <p className="cmtt-proof">{item.proof()}</p>
              </div>
            </li>
          ))}
        </Reveal>
        <p className="cmtt-sig">{site.name}</p>
      </div>
    </section>
  );
}
