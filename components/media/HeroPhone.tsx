"use client";

import { useEffect, useRef, useState } from "react";
import { filmCaptions, filmPoster, filmSrc, type Film } from "@/lib/media";
import { useReducedMotion } from "./useReducedMotion";

/** Phone frame playing a muted film; the caption chip follows what he says. */
export function HeroPhone({ film }: { film: Film }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [line, setLine] = useState(film.quote ?? "");
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const tr = v.textTracks?.[0];
    if (tr) {
      tr.mode = "hidden";
      const on = () => {
        const c = tr.activeCues?.[0] as VTTCue | undefined;
        if (c?.text) setLine(c.text);
      };
      tr.addEventListener("cuechange", on);
      if (!reduced) v.play().catch(() => {});
      return () => tr.removeEventListener("cuechange", on);
    }
  }, [reduced]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="mx-phone">
      <video
        ref={ref}
        src={filmSrc(film.slug)}
        poster={filmPoster(film.slug)}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={`${film.title}, muted preview`}
      >
        {film.captions ? (
          <track kind="captions" srcLang="en" label="English" src={filmCaptions(film.slug)} />
        ) : null}
      </video>
      <div className="mx-ctrl" style={{ top: 20, right: 20 }}>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause preview" : "Play preview"}
        >
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>
      <p className="mx-cap" aria-live="off">
        <span>In his words</span>
        {line}
      </p>
    </div>
  );
}
