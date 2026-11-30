import type { ReactNode } from "react";

/**
 * Line illustrations for designed guide covers (guides without a photo).
 * 120 x 120 viewBox, drawn in the badge line style: gold strokes
 * (currentColor) with lagoon accents (className "ac"). Keyed by the
 * `coverArt` front matter field.
 */
export const coverArt: Record<string, ReactNode> = {
  // Anaemia pillar: a blood drop whose level sits low, red cells below the
  // line, and an arrow pointing down (low haemoglobin).
  "anaemia-low-hb": (
    <>
      <path d="M60 14C60 14 90 46 90 70a30 30 0 0 1-60 0C30 46 60 14 60 14z" />
      <path className="ac" d="M32 72h56" strokeDasharray="3 4" />
      <ellipse cx="47" cy="86" rx="8.5" ry="5.5" />
      <ellipse cx="47" cy="86" rx="3.5" ry="1.8" />
      <ellipse cx="65" cy="91" rx="8.5" ry="5.5" />
      <ellipse cx="65" cy="91" rx="3.5" ry="1.8" />
      <ellipse cx="72" cy="79.5" rx="7" ry="4.5" />
      <ellipse cx="72" cy="79.5" rx="2.8" ry="1.5" />
      <path className="ac" d="M104 34v26M98 54l6 6 6-6" />
    </>
  ),
};

export function CoverArt({ name, size = 120 }: { name: string; size?: number }) {
  const art = coverArt[name];
  if (!art) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {art}
    </svg>
  );
}
