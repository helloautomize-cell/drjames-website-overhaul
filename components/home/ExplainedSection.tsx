import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/lib/icons";
import { ReelCard } from "@/components/media/ReelCard";
import {
  EXPLAINERS,
  PAPER,
  REVIEWS,
  TEACHING_FILMS,
  byDate,
  explainerSrc,
  fmtMonth,
  topicById,
} from "@/lib/media";

/**
 * Home: the newest film, the two newest explainers, the 2026 paper and the
 * Google rating. Updates by itself as new items are added to lib/media.ts.
 */
export function ExplainedSection() {
  const film = [...TEACHING_FILMS].sort(byDate)[0];
  const latest = [...EXPLAINERS].sort(byDate).slice(0, 2);

  return (
    <section className="sec" aria-labelledby="mx-home-h">
      <div className="container">
        <div className="hl-sec-h">
          <div className="sec-h">
            <span className="eyebrow">Explained by Dr. James</span>
            <h2 id="mx-home-h">
              Clear answers, <em className="acc">before you even book</em>
            </h2>
          </div>
          <Link className="hl-home-all" href="/explained/">
            All films and explainers
            <Icon name="arrow" size={18} />
          </Link>
        </div>
        <div className="mx-hb">
          <ReelCard film={film} auto chip={`Newest film · ${fmtMonth(film.date)}`} />
          {latest.map((e) => (
            <Link key={e.id} className="mx-img" href={`/explained/#topic-${e.topic}`}>
              <Image
                src={explainerSrc(e.id)}
                alt={`${e.title}: explainer by Dr. James`}
                width={e.w}
                height={e.h}
                sizes="(max-width: 960px) 50vw, 360px"
              />
              <span>{topicById(e.topic).label}</span>
            </Link>
          ))}
          <Link className="mx-pap" href="/explained/#research">
            <small className="eyebrow">Published 2026</small>
            <b>{PAPER.title.replace(/: a scoping review$/, "")}</b>
            <span>{PAPER.journal} →</span>
          </Link>
          <a className="mx-g" href="/explained/#patients">
            <span>Google rating</span>
            <b>{REVIEWS.rating}</b>
            <span>
              {REVIEWS.count} reviews · most mention {REVIEWS.topics[0].label.toLowerCase()}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
