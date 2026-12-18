"use client";

import { useEffect, useRef, useState } from "react";
import { filmCaptions, filmPoster, filmSrc, type Film } from "@/lib/media";
import { useReducedMotion } from "./useReducedMotion";

/** Phone frame playing a muted film; the caption chip follows what he says. */
export function HeroPhone({ film }: { film: Film }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [line, setLine] = useState(film.quote ?? "");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const heard = useRef(false);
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

  const sound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      // first time sound goes on, start from the beginning so nothing is missed
      if (!heard.current) {
        heard.current = true;
        v.currentTime = 0;
      }
      v.play().catch(() => {});
    }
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
        aria-label={film.title}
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
        <button
          type="button"
          className={muted ? "mx-sound off" : "mx-sound"}
          onClick={sound}
          aria-pressed={!muted}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4z" />
            {muted ? (
              <path d="m22 9-6 6M16 9l6 6" />
            ) : (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            )}
          </svg>
          {muted ? <span>Tap for sound</span> : null}
        </button>
      </div>
      <p className="mx-cap" aria-live="off">
        <span>In his words</span>
        {line}
      </p>
    </div>
  );
}
