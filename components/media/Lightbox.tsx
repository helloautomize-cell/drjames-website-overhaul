"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { explainerSrc, fmtMonth, igUrl, type Explainer } from "@/lib/media";

export type ExplainerItem = Explainer & { href: string; hrefLabel: string; topicLabel: string };

/** Full-screen view of one explainer, with previous/next and arrow keys. */
export function Lightbox({
  items,
  index,
  onIndex,
}: {
  items: ExplainerItem[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) {
      opener.current = document.activeElement;
      d.showModal();
      d.scrollTop = 0;
      d.querySelector<HTMLElement>(".mx-x")?.focus({ preventScroll: true });
    }
    if (index === null && d.open) d.close();
  }, [index]);

  const x = index !== null ? items[index] : null;
  const step = (s: number) => {
    if (index === null) return;
    onIndex((index + s + items.length) % items.length);
  };

  return (
    <dialog
      ref={ref}
      className="mx-lb"
      aria-label={x ? x.title : "Explainer"}
      onClose={() => {
        onIndex(null);
        (opener.current as HTMLElement | null)?.focus?.();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => {
        if (e.target === ref.current) onIndex(null);
      }}
    >
      {x ? (
        <div className="mx-lbg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={explainerSrc(x.id)} alt={`${x.title}. ${x.summary}`} width={x.w} height={x.h} />
          <div className="mx-lbs">
            <span className="mx-tag">{x.topicLabel}</span>
            <h3>{x.title}</h3>
            <p>{x.summary}</p>
            <p className="mx-note">
              Posted by Dr. James on{" "}
              <a href={igUrl(x.id)} target="_blank" rel="noopener noreferrer" className="mx-link">
                Instagram
              </a>
              , {fmtMonth(x.date)}.
            </p>
            <div className="mx-lbrow">
              <Link className="mx-pill p" href={x.href} onClick={() => onIndex(null)}>
                {x.hrefLabel} <span aria-hidden="true">→</span>
              </Link>
              <div className="mx-lbnav">
                <button
                  type="button"
                  className="mx-round"
                  onClick={() => step(-1)}
                  aria-label="Previous explainer"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="mx-round"
                  onClick={() => step(1)}
                  aria-label="Next explainer"
                >
                  →
                </button>
              </div>
            </div>
          </div>
          <button type="button" className="mx-x" onClick={() => onIndex(null)} aria-label="Close">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
