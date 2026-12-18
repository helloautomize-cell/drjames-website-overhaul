"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { explainerSrc, fmtMonth } from "@/lib/media";
import { Lightbox, type ExplainerItem } from "./Lightbox";

/**
 * Horizontal scroll-snap strip of explainers with arrow buttons and keyboard
 * arrows; cards open the shared lightbox. `lead` renders before the cards
 * (e.g. a film card).
 */
export function ExplainerStrip({
  items,
  label,
  variant = "card",
  head,
  lead,
}: {
  items: ExplainerItem[];
  label: string;
  variant?: "card" | "night";
  head?: ReactNode;
  lead?: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const move = (dir: number) => {
    const t = track.current;
    if (!t) return;
    const first = t.children[0] as HTMLElement | undefined;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({
      left: dir * ((first?.offsetWidth ?? 300) + 18),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div className="mx-head" style={{ marginBottom: 18 }}>
        <div>{head}</div>
        <div className="mx-arrows">
          <button
            type="button"
            className="mx-round"
            onClick={() => move(-1)}
            aria-label="Scroll back"
          >
            ←
          </button>
          <button
            type="button"
            className="mx-round"
            onClick={() => move(1)}
            aria-label="Scroll forward"
          >
            →
          </button>
        </div>
      </div>
      <div
        className="mx-track"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {lead}
        {items.map((x, i) =>
          variant === "night" ? (
            <button key={x.id} type="button" className="mx-rcard" onClick={() => setOpen(i)}>
              <Image
                src={explainerSrc(x.id)}
                alt={x.title}
                width={x.w}
                height={x.h}
                sizes="320px"
              />
              <div>
                <b>{x.title}</b>
                <span>
                  {x.topicLabel} · {fmtMonth(x.date)}
                </span>
              </div>
            </button>
          ) : (
            <button key={x.id} type="button" className="mx-card" onClick={() => setOpen(i)}>
              <Image
                src={explainerSrc(x.id)}
                alt={x.title}
                width={x.w}
                height={x.h}
                sizes="200px"
              />
              <div>
                <b>{x.title}</b>
                <small>
                  <span>{fmtMonth(x.date)}</span>
                </small>
              </div>
            </button>
          ),
        )}
      </div>
      <Lightbox items={items} index={open} onIndex={setOpen} />
    </>
  );
}
