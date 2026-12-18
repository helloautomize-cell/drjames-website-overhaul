"use client";

import { useRef, useState } from "react";
import { filmCaptions, filmPoster, filmSrc, fmtDuration, type Film } from "@/lib/media";

/** Square film player with clickable chapters and a gold progress line. */
export function FeatureFilm({ film }: { film: Film }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [t, setT] = useState(0);
  const chapters = film.chapters ?? [];
  const active = chapters.reduce((k, c, i) => (t >= c.t ? i : k), 0);

  const go = (at: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = at;
    v.muted = false;
    setStarted(true);
    v.play().catch(() => {});
  };

  return (
    <>
      <div>
        <div className="mx-screen">
          <video
            ref={ref}
            src={filmSrc(film.slug)}
            poster={filmPoster(film.slug)}
            playsInline
            preload="none"
            controls={started}
            onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
            aria-label={`Film: ${film.title}`}
          >
            {film.captions ? (
              <track
                kind="captions"
                srcLang="en"
                label="English"
                src={filmCaptions(film.slug)}
                default
              />
            ) : null}
          </video>
          {!started ? (
            <button
              type="button"
              className="mx-play"
              onClick={() => go(0)}
              aria-label={`Play the film, ${fmtDuration(film.duration)}`}
            >
              <i>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </i>
              <small>Film · {fmtDuration(film.duration)} · English captions</small>
            </button>
          ) : null}
        </div>
        <div className="mx-prog" aria-hidden="true">
          <i style={{ width: `${Math.min(100, (t / film.duration) * 100)}%` }} />
        </div>
      </div>
      <div>
        <span className="eyebrow">Featured film</span>
        <h2>
          &ldquo;{film.quote?.replace(/my world\.?$/, "")}
          <em className="acc">my world</em>.&rdquo;
        </h2>
        <p className="mx-lead">{film.summary} Jump to any part of the story.</p>
        <ol className="mx-chap">
          {chapters.map((c, i) => (
            <li key={c.t} className={started && i === active ? "on" : undefined}>
              <button type="button" onClick={() => go(c.t)}>
                <time>{fmtDuration(c.t)}</time>
                <b>{c.label}</b>
                <small>{c.sub}</small>
              </button>
            </li>
          ))}
        </ol>
        {film.transcript ? (
          <details className="mx-tx">
            <summary>Read the transcript</summary>
            <p>{film.transcript}</p>
          </details>
        ) : null}
      </div>
    </>
  );
}
