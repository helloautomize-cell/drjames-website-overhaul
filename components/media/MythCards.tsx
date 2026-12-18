"use client";

import { useState } from "react";

const MYTHS = [
  {
    m: "If I take medicine, I can eat anything.",
    a: "Medicines work best together with food choices and activity. Your plan covers all three.",
  },
  {
    m: "Insulin means my diabetes is severe.",
    a: "Insulin is a treatment, not a verdict. Many people need it at some point, and the dose is adjusted to your readings.",
  },
  {
    m: "If I feel fine, my sugar is fine.",
    a: "Diabetes is often silent. Regular HbA1c and kidney checks find problems before symptoms do.",
  },
];

/** Three tap-to-turn cards from his "5 Common Diabetes Myths" post. */
export function MythCards() {
  const [on, setOn] = useState<number[]>([]);
  return (
    <section aria-labelledby="mx-myth-h" style={{ marginTop: 36 }}>
      <h2 id="mx-myth-h" style={{ fontSize: 26, margin: 0 }}>
        Myth or fact?{" "}
        <span style={{ font: "500 14px/1 var(--sans)", color: "var(--ink-2)" }}>Tap a card</span>
      </h2>
      <div className="mx-myths">
        {MYTHS.map((x, i) => {
          const flipped = on.includes(i);
          return (
            <button
              key={x.m}
              type="button"
              className="mx-myth"
              aria-pressed={flipped}
              onClick={() => setOn((s) => (flipped ? s.filter((k) => k !== i) : [...s, i]))}
            >
              <small>{flipped ? "Dr. James says" : "Myth"}</small>
              <b>&ldquo;{x.m}&rdquo;</b>
              <p aria-live="polite">{flipped ? x.a : "Tap to see the answer"}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
