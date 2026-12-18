"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { explainerSrc, fmtMonth, type Topic, type TopicId } from "@/lib/media";
import { Lightbox, type ExplainerItem } from "./Lightbox";

const STYLE: Record<TopicId, string> = {
  sugar: "pet w2",
  heart: "dark h2",
  lungs: "",
  thyroid: "",
  liver: "",
  kidney: "",
  sleep: "w2",
  prevent: "dark w2",
};
const PAGE = 12;

/**
 * Topic bento + filterable wall + lightbox. The filter lives in the URL hash
 * (#topic-sugar) so a topic can be shared or linked from elsewhere.
 */
export function ExplainerGallery({ items, topics }: { items: ExplainerItem[]; topics: Topic[] }) {
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const read = () => {
      const m = location.hash.match(/^#topic-([a-z]+)$/);
      if (m && topics.some((t) => t.id === m[1])) {
        setTopic(m[1] as TopicId);
        setShown(PAGE);
      }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, [topics]);

  const list = useMemo(
    () => (topic === "all" ? items : items.filter((x) => x.topic === topic)),
    [items, topic],
  );
  const count = (id: TopicId) => items.filter((x) => x.topic === id).length;

  const pick = (id: TopicId | "all", scroll = false) => {
    setTopic(id);
    setShown(PAGE);
    history.replaceState(null, "", id === "all" ? location.pathname : `#topic-${id}`);
    if (scroll) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("library")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <section className="mx-sec" id="topics" aria-labelledby="mx-topics-h">
        <div className="container">
          <div className="mx-head">
            <div>
              <span className="eyebrow">Browse by topic</span>
              <h2 id="mx-topics-h">
                Start with the part of you <em className="acc">that worries you</em>.
              </h2>
            </div>
            <p className="mx-lead">
              The same areas Dr. James looks after, so a question leads straight to the right
              explainers.
            </p>
          </div>
          <div className="mx-bento">
            {topics.map((t) => {
              const stack = items.filter((x) => x.topic === t.id).slice(0, 3);
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`mx-tile ${STYLE[t.id]}`}
                  onClick={() => pick(t.id, true)}
                >
                  <div>
                    <h3>{t.label}</h3>
                    <p>{t.line}</p>
                  </div>
                  <span className="n">
                    <i>{count(t.id)}</i> explainers <span aria-hidden="true">→</span>
                  </span>
                  <span className="mx-stack" aria-hidden="true">
                    {stack.map((x) => (
                      <Image
                        key={x.id}
                        src={explainerSrc(x.id)}
                        alt=""
                        width={x.w}
                        height={x.h}
                        sizes="200px"
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-sec" style={{ paddingTop: 0 }} id="library" aria-labelledby="mx-lib-h">
        <div className="container">
          <div className="mx-head" style={{ marginBottom: 26 }}>
            <div>
              <span className="eyebrow">Every explainer</span>
              <h2 id="mx-lib-h">The visual library</h2>
            </div>
          </div>
          <div className="mx-filters" role="group" aria-label="Filter explainers by topic">
            <button type="button" aria-pressed={topic === "all"} onClick={() => pick("all")}>
              All<span>{items.length}</span>
            </button>
            {topics.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={topic === t.id}
                onClick={() => pick(t.id)}
              >
                {t.label}
                <span>{count(t.id)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {Math.min(shown, list.length)} of {list.length} explainers
          </p>
          <div className="mx-wall">
            {list.slice(0, shown).map((x) => (
              <button
                key={x.id}
                type="button"
                className="mx-card"
                onClick={() => setOpen(list.indexOf(x))}
              >
                <Image
                  src={explainerSrc(x.id)}
                  alt={x.title}
                  width={x.w}
                  height={x.h}
                  sizes="(max-width: 600px) 92vw, (max-width: 1080px) 45vw, 300px"
                />
                <div>
                  <b>{x.title}</b>
                  <small>
                    <span>{x.topicLabel}</span>
                    <span>{fmtMonth(x.date)}</span>
                  </small>
                </div>
              </button>
            ))}
          </div>
          {shown < list.length ? (
            <div className="mx-more">
              <button type="button" className="mx-pill" onClick={() => setShown((n) => n + PAGE)}>
                Show more <span aria-hidden="true">↓</span>
              </button>
            </div>
          ) : null}
        </div>
      </section>
      <Lightbox items={list} index={open} onIndex={setOpen} />
    </>
  );
}
