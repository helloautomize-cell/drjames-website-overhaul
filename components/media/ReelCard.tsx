"use client";

import { useEffect, useRef, useState } from "react";
import { filmCaptions, filmPoster, filmSrc, fmtDuration, type Film } from "@/lib/media";
import { useReducedMotion } from "./useReducedMotion";

function SoundIcon({ on }: { on: boolean }) {
  return (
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
      {on ? (
        <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
      ) : (
        <path d="m22 9-6 6M16 9l6 6" />
      )}
    </svg>
  );
}

function setTrackMode(v: HTMLVideoElement, on: boolean) {
  const tr = v.textTracks?.[0];
  if (tr) tr.mode = on ? "showing" : "hidden";
}

/** First sentence, without breaking on "Dr." */
const firstSentence = (s: string) => s.match(/^.*?(?<!\bDr)[.!?](?=\s|$)/)?.[0] ?? s;

function PlayIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/**
 * Vertical film card. `auto` cards play muted while on screen; the others play
 * on hover or focus. Every card has its own play/pause and sound buttons, and
 * captions show as soon as sound is on. Nothing moves under reduced motion
 * until the visitor presses play.
 */
export function ReelCard({
  film,
  auto = false,
  quote = false,
  chip,
  className = "",
}: {
  film: Film;
  auto?: boolean;
  quote?: boolean;
  chip?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [near, setNear] = useState(false);
  const reduced = useReducedMotion();
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true);
        if (!e.isIntersecting) v.pause();
        else if (auto && !reduced && !userPaused.current) v.play().catch(() => {});
      },
      { threshold: 0.45, rootMargin: "200px 0px 0px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [auto, reduced]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    setTrackMode(v, !muted);
  }, [muted]);

  const hoverPlay = () => {
    if (!auto && !reduced && ref.current && ref.current.paused) ref.current.play().catch(() => {});
  };
  const hoverStop = () => {
    if (!auto && muted && ref.current) ref.current.pause();
  };
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };
  const sound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) {
      v.currentTime = v.currentTime < 1 ? 0 : v.currentTime;
      v.play().catch(() => {});
    }
  };

  return (
    <figure
      className={`mx-reel ${className}`}
      onMouseEnter={hoverPlay}
      onMouseLeave={hoverStop}
      onFocus={hoverPlay}
    >
      <video
        ref={ref}
        src={near ? filmSrc(film.slug) : undefined}
        poster={filmPoster(film.slug)}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={`${film.title}. ${film.summary}`}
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
      <span className="mx-chip">{chip ?? `${film.kind} · ${fmtDuration(film.duration)}`}</span>
      <div className="mx-ctrl">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${film.title}` : `Play ${film.title}`}
        >
          <PlayIcon playing={playing} />
        </button>
        <button
          type="button"
          onClick={sound}
          aria-pressed={!muted}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
        >
          <SoundIcon on={!muted} />
        </button>
      </div>
      {quote && film.quote && muted ? <p className="mx-quote">&ldquo;{film.quote}&rdquo;</p> : null}
      <figcaption className="mx-meta">
        <b>{film.title}</b>
        <span>{film.language ?? firstSentence(film.summary)}</span>
      </figcaption>
    </figure>
  );
}
