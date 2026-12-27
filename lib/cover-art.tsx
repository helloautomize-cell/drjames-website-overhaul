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
  // ADA 2027 guidelines update: a guideline page with ticks and a heart
  // (care that protects the heart and kidneys from the start).
  "guideline-2027": (
    <>
      <rect x="18" y="16" width="52" height="76" rx="6" />
      <path d="M28 32h32M28 44h32M28 56h20" />
      <path className="ac" d="M28 72l4 4 8-8" />
      <path className="ac" d="M93 62c-5-7-17-4-17 5 0 9 17 19 17 19s17-10 17-19c0-9-12-12-17-5z" />
      <path d="M18 100h84" />
    </>
  ),
  // Iron deficiency: a blood drop with an iron capsule.
  "iron-drop": (
    <>
      <path d="M48 18C48 18 74 46 74 66a26 26 0 0 1-52 0C22 46 48 18 48 18z" />
      <ellipse cx="42" cy="70" rx="7.5" ry="4.8" />
      <ellipse cx="56" cy="78" rx="7.5" ry="4.8" />
      <g transform="rotate(-40 88 76)">
        <rect x="72" y="68" width="32" height="16" rx="8" />
        <path className="ac" d="M88 68v16" />
      </g>
    </>
  ),
  // Vitamin B12: a nerve cell with a small drop.
  "b12-nerve": (
    <>
      <circle cx="40" cy="58" r="10" />
      <path d="M33 51l-9-9M31 62l-11 4M40 48V34M47 51l6-8" />
      <path d="M50 60c12 0 20 4 30 4s14-4 22-4" />
      <path d="M96 56l6 4-6 4M102 60h6" />
      <path className="ac" d="M70 78s9 10 9 16a9 9 0 0 1-18 0c0-6 9-16 9-16z" />
    </>
  ),
  // Iron, ferritin and TIBC: three tubes, levels compared.
  "iron-tubes": (
    <>
      <path d="M32 28v50a8 8 0 0 0 16 0V28M28 28h24" />
      <path d="M52 28v50a8 8 0 0 0 16 0V28M48 28h24" />
      <path d="M72 28v50a8 8 0 0 0 16 0V28M68 28h24" />
      <path className="ac" d="M32 70h16M52 52h16M72 62h16" />
      <path d="M26 98h68" />
    </>
  ),
  // Stool test: a sample pot under a magnifier.
  "stool-test": (
    <>
      <rect x="26" y="44" width="40" height="46" rx="6" />
      <path d="M22 44h48M30 36h32v8" />
      <path d="M34 60h24M34 70h16" />
      <circle className="ac" cx="80" cy="58" r="14" />
      <path className="ac" d="M90 68l12 12" />
    </>
  ),
  // Haemoglobinopathies: a DNA strand beside a round and a sickle cell.
  "hb-genes": (
    <>
      <path d="M28 20c16 13 16 27 0 40s-16 27 0 40" /><path d="M44 20c-16 13-16 27 0 40s16 27 0 40" /><path className="ac" d="M30 30h12M30 50h12M30 70h12M30 90h12" /><ellipse cx="82" cy="44" rx="13" ry="8.5" /><ellipse cx="82" cy="44" rx="5" ry="2.6" /><path d="M70 84c6-12 22-14 30-6-10-2-20 2-24 12z" />
    </>
  ),
  // Diabetes treatment: a glucose meter, a tablet and a pen.
  "diabetes-care": (
    <>
      <rect x="22" y="30" width="38" height="58" rx="8" />
      <rect className="ac" x="29" y="38" width="24" height="16" rx="3" />
      <path d="M41 62v12M35 68h12" />
      <circle cx="84" cy="40" r="11" />
      <path d="M77 47l14-14" />
      <g transform="rotate(-50 82 82)">
        <rect x="64" y="77" width="36" height="10" rx="4" />
        <path className="ac" d="M100 82h8" />
      </g>
    </>
  ),
  // Insulin: a vial with a drop.
  "insulin-vial": (
    <>
      <rect x="38" y="22" width="32" height="10" rx="3" />
      <path d="M42 32v6c-6 4-8 8-8 14v34a8 8 0 0 0 8 8h24a8 8 0 0 0 8-8V52c0-6-2-10-8-14v-6" />
      <rect className="ac" x="40" y="58" width="28" height="18" rx="2" />
      <path className="ac" d="M92 56s8 9 8 15a8 8 0 0 1-16 0c0-6 8-15 8-15z" />
    </>
  ),
  // Weight-loss medicine in type 2 diabetes: a scale and a pen.
  "scale-pen": (
    <>
      <rect x="20" y="44" width="60" height="50" rx="10" />
      <path d="M36 62a14 14 0 0 1 28 0" />
      <path className="ac" d="M50 62l-6-8" />
      <g transform="rotate(-55 90 50)">
        <rect x="70" y="45" width="40" height="10" rx="4" />
        <rect className="ac" x="80" y="47" width="10" height="6" rx="1.5" />
        <path d="M110 50h8" />
      </g>
    </>
  ),
  // Starting insulin: a pen with the dose window, and a clock.
  "insulin-pen": (
    <>
      <g transform="rotate(-30 56 62)">
        <rect x="14" y="54" width="12" height="16" rx="3" />
        <rect x="26" y="52" width="58" height="20" rx="6" />
        <rect className="ac" x="36" y="57" width="16" height="10" rx="2" />
        <path d="M84 56h8v12h-8M92 62h12" />
      </g>
      <circle cx="86" cy="86" r="14" />
      <path className="ac" d="M86 78v8l6 4" />
    </>
  ),
  // Cholesterol: an artery cross-section with plaque.
  "artery-plaque": (
    <>
      <circle cx="60" cy="60" r="36" />
      <circle cx="60" cy="60" r="28" />
      <path className="ac" d="M36 70c8-4 18-4 24 4 8 8 18 6 24-2" />
      <circle cx="56" cy="50" r="4" />
      <circle cx="70" cy="56" r="3" />
      <circle cx="48" cy="60" r="2.5" />
    </>
  ),
  // Lp(a): an inherited particle with its tail, beside a gene.
  "lpa-particle": (
    <>
      <circle cx="54" cy="50" r="22" /><circle cx="54" cy="50" r="12" /><path className="ac" d="M74 40c8-6 10 4 16-2s10 4 14-2" /><path d="M30 92c6-8 12-8 18 0s12 8 18 0 12-8 18 0" /><path d="M30 92c6 8 12 8 18 0s12-8 18 0 12 8 18 0" />
    </>
  ),
  // ApoB: particles, each carrying one marker.
  "apob-count": (
    <>
      <circle cx="40" cy="44" r="13" />
      <circle cx="76" cy="40" r="11" />
      <circle cx="58" cy="76" r="15" />
      <circle cx="88" cy="78" r="9" />
      <circle className="ac" cx="49" cy="35" r="3" />
      <circle className="ac" cx="84" cy="33" r="3" />
      <circle className="ac" cx="69" cy="65" r="3" />
      <circle className="ac" cx="94" cy="72" r="3" />
    </>
  ),
  // Lowering cholesterol: a bowl of oats and a heart.
  "oats-heart": (
    <>
      <path d="M22 62h76a38 30 0 0 1-76 0z" />
      <path d="M42 96h36" />
      <path className="ac" d="M36 56c4-6 10-6 14 0M54 56c4-6 10-6 14 0M72 56c4-6 10-6 14 0" />
      <path d="M60 40s-14-8-14-16a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 8-14 16-14 16z" />
    </>
  ),
  // Thyroid follow-up: the thyroid with a calendar.
  "thyroid-calendar": (
    <>
      <g transform="translate(-6 -4) scale(0.78)"><path d="M57 60c-2-14-8-26-16-28-8-2-14 8-14 22 0 14 6 26 14 26 8 0 14-10 16-20z" /><path d="M63 60c2-14 8-26 16-28 8-2 14 8 14 22 0 14-6 26-14 26-8 0-14-10-16-20z" /><path d="M56 66h8M60 14v22" /><path className="ac" d="M55 20h10M55 28h10" /></g><rect x="62" y="70" width="38" height="32" rx="6" /><path d="M62 80h38M72 66v8M90 66v8" /><path className="ac" d="M72 90l6 6 12-12" />
    </>
  ),
  // Levothyroxine: a tablet and a glass of water.
  "tablet-water": (
    <>
      <path d="M26 32h34l-5 64H31z" /><path className="ac" d="M29 54h28" /><circle cx="84" cy="50" r="16" /><path d="M72 60l24-20" /><circle cx="86" cy="90" r="10" /><path className="ac" d="M86 84v6l4 3" />
    </>
  ),
  // Overactive thyroid: three treatment paths.
  "thyroid-three": (
    <>
      <g transform="translate(19 -6) scale(0.68)"><path d="M57 60c-2-14-8-26-16-28-8-2-14 8-14 22 0 14 6 26 14 26 8 0 14-10 16-20z" /><path d="M63 60c2-14 8-26 16-28 8-2 14 8 14 22 0 14-6 26-14 26-8 0-14-10-16-20z" /><path d="M56 66h8M60 14v22" /><path className="ac" d="M55 20h10M55 28h10" /></g><path d="M60 62v8" /><path className="ac" d="M60 70L34 96M60 70v28M60 70l26 26" /><circle cx="34" cy="98" r="3" /><circle cx="60" cy="100" r="3" /><circle cx="86" cy="98" r="3" />
    </>
  ),
  // Thyroiditis: an inflamed thyroid.
  "thyroid-inflamed": (
    <>
      <g transform="translate(0 8)"><path d="M57 60c-2-14-8-26-16-28-8-2-14 8-14 22 0 14 6 26 14 26 8 0 14-10 16-20z" /><path d="M63 60c2-14 8-26 16-28 8-2 14 8 14 22 0 14-6 26-14 26-8 0-14-10-16-20z" /><path d="M56 66h8M60 14v22" /><path className="ac" d="M55 20h10M55 28h10" /></g><path className="ac" d="M24 52l-8-3M96 52l8-3M28 34l-6-6M92 34l6-6M30 90l-7 4M90 90l7 4" />
    </>
  ),
  // Repeat thyroid tests: a calendar and a test tube.
  "test-calendar": (
    <>
      <rect x="22" y="32" width="56" height="54" rx="8" />
      <path d="M22 48h56M36 24v14M64 24v14" />
      <path className="ac" d="M34 60h6M48 60h6M62 60h6M34 72h6M48 72h6" />
      <path d="M88 38v44a7 7 0 0 0 14 0V38M84 38h22" />
      <path className="ac" d="M88 66h14" />
    </>
  ),
  // Kidney tests: a kidney and a sample tube.
  "kidney-tube": (
    <>
      <g transform="translate(-10 0) scale(0.95)"><path d="M66 22c-18-4-36 10-36 34s14 40 34 40c14 0 20-10 18-18-2-8-10-10-10-18s8-10 10-18c2-10-6-18-16-20z" /></g><path className="ac" d="M64 60c8 2 10 10 8 20" /><path d="M90 50v36a7 7 0 0 0 14 0V50M86 50h22" /><path className="ac" d="M90 74h14" />
    </>
  ),
  // Low eGFR and CKD stages: a gauge pointing low.
  "egfr-gauge": (
    <>
      <path d="M22 82a38 38 0 0 1 76 0" />
      <path d="M28 64l6 3M40 50l4 5M60 44v6M80 50l-4 5M92 64l-6 3" />
      <path className="ac" d="M60 82L38 64" />
      <circle cx="60" cy="82" r="4" />
      <path d="M30 96h60" />
    </>
  ),
  // UTI: the bladder with bacteria.
  "bladder-bacteria": (
    <>
      <path d="M60 34c-17 0-28 11-28 26 0 13 9 22 20 26l2 12h12l2-12c11-4 20-13 20-26 0-15-11-26-28-26z" /><path d="M42 40L34 24M78 40l8-16" /><rect className="ac" x="46" y="52" width="12" height="6" rx="3" transform="rotate(-20 52 55)" /><rect className="ac" x="62" y="58" width="12" height="6" rx="3" transform="rotate(25 68 61)" /><rect className="ac" x="53" y="68" width="12" height="6" rx="3" transform="rotate(-5 59 71)" />
    </>
  ),
  // Recurrent UTI: the bladder circled by returning arrows.
  "bladder-cycle": (
    <>
      <g transform="translate(15 15) scale(0.75)"><path d="M60 34c-17 0-28 11-28 26 0 13 9 22 20 26l2 12h12l2-12c11-4 20-13 20-26 0-15-11-26-28-26z" /><path d="M42 40L34 24M78 40l8-16" /></g><path className="ac" d="M22 60a38 38 0 0 1 62-30M98 60a38 38 0 0 1-62 30" /><path className="ac" d="M78 24l7 6-8 3M42 96l-7-6 8-3" />
    </>
  ),
  // Liver function tests: the liver and a report.
  "liver-report": (
    <>
      <g transform="translate(-6 -6) scale(0.9)"><path d="M18 48c2-12 20-18 44-18 18 0 34 4 40 10 4 4 2 10-4 14-12 10-28 20-46 24-16 4-30-2-34-14-1-6-1-11 0-16z" /></g><rect x="70" y="60" width="32" height="40" rx="5" /><path d="M78 56h16v8H78z" /><path className="ac" d="M77 74h18M77 82h12M77 90h16" />
    </>
  ),
  // GGT: a sample tube with a raised level.
  "ggt-tube": (
    <>
      <path d="M36 22v54a10 10 0 0 0 20 0V22M30 22h32" /><path className="ac" d="M36 44h20" /><path className="ac" d="M90 64V30M82 38l8-8 8 8" /><g transform="translate(50 62) scale(0.5)"><path d="M18 48c2-12 20-18 44-18 18 0 34 4 40 10 4 4 2 10-4 14-12 10-28 20-46 24-16 4-30-2-34-14-1-6-1-11 0-16z" /></g>
    </>
  ),
  // Jaundice: an eye, with the sclera highlighted.
  "eye-jaundice": (
    <>
      <path d="M16 60c12-18 27-27 44-27s32 9 44 27c-12 18-27 27-44 27S28 78 16 60z" />
      <circle cx="60" cy="60" r="15" />
      <circle cx="60" cy="60" r="6" />
      <path className="ac" d="M24 60c4-6 9-11 14-14M96 60c-4-6-9-11-14-14M24 60c4 6 9 11 14 14M96 60c-4 6-9 11-14 14" />
    </>
  ),
  // High bilirubin: an old red cell breaking down, on to the liver.
  "bilirubin-path": (
    <>
      <ellipse cx="28" cy="52" rx="12" ry="8" /><ellipse cx="28" cy="52" rx="4.5" ry="2.4" /><path className="ac" d="M44 52h14M52 46l6 6-6 6" /><g transform="translate(52 30) scale(0.55)"><path d="M18 48c2-12 20-18 44-18 18 0 34 4 40 10 4 4 2 10-4 14-12 10-28 20-46 24-16 4-30-2-34-14-1-6-1-11 0-16z" /></g><path className="ac" d="M84 78s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z" />
    </>
  ),
  // Weight gain: a scale with an upward arrow.
  "scale-up": (
    <>
      <rect x="18" y="40" width="64" height="56" rx="12" />
      <path d="M34 60a16 16 0 0 1 32 0" />
      <path d="M50 60l8-8" />
      <path className="ac" d="M98 82V38M90 46l8-8 8 8" />
    </>
  ),
  // Unintentional weight loss: a scale with a downward arrow.
  "scale-down": (
    <>
      <rect x="18" y="40" width="64" height="56" rx="12" />
      <path d="M34 60a16 16 0 0 1 32 0" />
      <path d="M50 60l-8-8" />
      <path className="ac" d="M98 38v44M90 74l8 8 8-8" />
    </>
  ),
  // Medicines and weight gain: a medicine bottle and an upward arrow.
  "pills-up": (
    <>
      <rect x="26" y="26" width="40" height="12" rx="3" />
      <path d="M30 38h32v52a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" />
      <rect className="ac" x="34" y="54" width="24" height="18" rx="2" />
      <g transform="rotate(-35 88 82)">
        <rect x="76" y="76" width="24" height="12" rx="6" />
        <path d="M88 76v12" />
      </g>
      <path className="ac" d="M92 58V30M85 37l7-7 7 7" />
    </>
  ),
  // Healthy weight gain: a plate and a dumbbell.
  "plate-dumbbell": (
    <>
      <circle cx="52" cy="54" r="28" />
      <circle cx="52" cy="54" r="18" />
      <path d="M92 28v18M88 28v10M96 28v10M92 46v14" />
      <path className="ac" d="M30 96h44M30 90v12M36 88v16M68 88v16M74 90v12" />
    </>
  ),
  // Ozempic vs Mounjaro: two pens side by side.
  "two-pens": (
    <>
      <rect x="28" y="20" width="18" height="64" rx="6" />
      <rect className="ac" x="32" y="34" width="10" height="14" rx="2" />
      <path d="M37 84v8M37 92v10" />
      <rect x="74" y="20" width="18" height="64" rx="6" />
      <rect className="ac" x="78" y="34" width="10" height="14" rx="2" />
      <path d="M83 84v8M83 92v10" />
      <path d="M60 30v60" strokeDasharray="2 5" />
    </>
  ),
  // Ozempic vs Wegovy: one medicine, two doses.
  "pen-doses": (
    <>
      <rect x="30" y="22" width="18" height="62" rx="6" />
      <rect className="ac" x="34" y="36" width="10" height="12" rx="2" />
      <path d="M39 84v16" />
      <rect x="68" y="16" width="24" height="70" rx="7" />
      <rect className="ac" x="73" y="32" width="14" height="16" rx="2" />
      <path d="M80 86v16" />
    </>
  ),
  // GLP-1 tablets vs injections: a tablet and a pen.
  "pill-vs-pen": (
    <>
      <circle cx="38" cy="54" r="16" />
      <path d="M27 65l22-22" />
      <path className="ac" d="M60 36v40" strokeDasharray="2 5" />
      <g transform="rotate(-40 84 60)">
        <rect x="64" y="54" width="40" height="12" rx="5" />
        <rect className="ac" x="74" y="56.5" width="10" height="7" rx="1.5" />
        <path d="M104 60h10" />
      </g>
    </>
  ),
  // GLP-1 eligibility: a measuring tape and a check mark.
  "tape-check": (
    <>
      <circle cx="46" cy="58" r="24" />
      <circle cx="46" cy="58" r="7" />
      <path d="M70 58h34v14H58" />
      <path d="M76 58v5M84 58v7M92 58v5M100 58v7" />
      <path className="ac" d="M70 92l8 8 16-16" />
    </>
  ),
  // What to eat on a GLP-1 medicine: a plate, fork and a leaf.
  "plate-protein": (
    <>
      <circle cx="58" cy="60" r="30" />
      <circle cx="58" cy="60" r="20" />
      <path className="ac" d="M50 66c0-10 8-16 18-16 0 10-8 16-18 16zM50 66l10-8" />
      <path d="M100 30v20c0 4-3 6-6 6v44M94 30v16M106 30v16" />
    </>
  ),
  // GLP-1 and heart health: a heart with a pulse line.
  "heart-pulse": (
    <>
      <path d="M60 94S22 72 22 48a19 19 0 0 1 38-8 19 19 0 0 1 38 8c0 24-38 46-38 46z" />
      <path className="ac" d="M28 60h18l6-12 8 24 6-12h26" />
    </>
  ),
  // Ramadan: a crescent, a star and a pen.
  "crescent-pen": (
    <>
      <path d="M64 18a32 32 0 1 0 26 52 26 26 0 1 1-26-52z" /><path className="ac" d="M88 26l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" /><rect x="38" y="94" width="40" height="9" rx="4" /><rect className="ac" x="46" y="96" width="9" height="5" rx="1.5" /><path d="M78 98.5h8" />
    </>
  ),
  // GLP-1 in Oman, cost and availability: a pharmacy sign and a pen.
  "pharmacy-pen": (
    <>
      <rect x="22" y="28" width="46" height="46" rx="10" />
      <path className="ac" d="M45 38v26M32 51h26" />
      <path d="M30 88h60" />
      <g transform="rotate(-50 90 62)">
        <rect x="72" y="57" width="34" height="10" rx="4" />
        <rect className="ac" x="80" y="59" width="9" height="6" rx="1.5" />
        <path d="M106 62h8" />
      </g>
    </>
  ),
  // Fake GLP-1 pens: a pen with a warning sign.
  "fake-pen": (
    <>
      <g transform="rotate(-35 46 66)">
        <rect x="14" y="60" width="56" height="14" rx="5" />
        <rect className="ac" x="26" y="63" width="12" height="8" rx="2" />
        <path d="M70 67h10" />
      </g>
      <path d="M84 24l24 42H60z" />
      <path className="ac" d="M84 38v14M84 58v1" />
    </>
  ),
  // Resistant hypertension: a BP cuff with a tube leading to a gauge.
  "bp-cuff": (
    <>
      <rect x="24" y="28" width="42" height="62" rx="10" />
      <path className="ac" d="M33 48h24M33 66h17" />
      <path d="M66 48c12 0 19 8 19 18" />
      <circle cx="88" cy="82" r="16" />
      <path className="ac" d="M88 82l8-7" />
    </>
  ),
  // Coordinated whole-person care: one central plan linked to several organs.
  "care-network": (
    <>
      <circle cx="60" cy="58" r="14" />
      <path className="ac" d="M53 58h14M60 51v14" />
      <circle cx="28" cy="30" r="9" />
      <circle cx="92" cy="30" r="9" />
      <circle cx="28" cy="88" r="9" />
      <circle cx="92" cy="88" r="9" />
      <path d="M38 37l11 11M82 37L71 48M38 81l11-11M82 81L71 70" />
      <path className="ac" d="M28 27v6M25 30h6M92 27v6M89 30h6M28 85v6M25 88h6M92 85v6M89 88h6" />
    </>
  ),
  // Fasting glucose: a stopwatch beside a blood drop.
  "fasting-glucose": (
    <>
      <circle cx="44" cy="62" r="24" />
      <path d="M36 32h16M44 32v6" />
      <path className="ac" d="M44 48v14l9 6" />
      <path d="M92 44s11 12 11 20a11 11 0 0 1-22 0c0-8 11-20 11-20z" />
      <path className="ac" d="M86 66h12" />
    </>
  ),
  // Diabetes, blood pressure and cholesterol: three bars against one target line.
  "three-targets": (
    <>
      <rect x="24" y="50" width="18" height="40" rx="4" />
      <rect x="51" y="36" width="18" height="54" rx="4" />
      <rect x="78" y="58" width="18" height="32" rx="4" />
      <path className="ac" d="M18 46h84" strokeDasharray="3 4" />
      <path d="M18 98h84" />
    </>
  ),
  // Diabetic kidney disease: a kidney with a blood drop.
  "kidney-drop": (
    <>
      <g transform="translate(-8 0) scale(0.95)"><path d="M66 22c-18-4-36 10-36 34s14 40 34 40c14 0 20-10 18-18-2-8-10-10-10-18s8-10 10-18c2-10-6-18-16-20z" /></g>
      <path className="ac" d="M64 60c8 2 10 10 8 20" />
      <path d="M94 40s10 11 10 18a10 10 0 0 1-20 0c0-7 10-18 10-18z" />
    </>
  ),
  // Cough and breathlessness: two lungs and airway with cough lines.
  "lungs-cough": (
    <>
      <path d="M60 18v28M60 46l-9 9M60 46l9 9" />
      <path d="M52 36c-10 4-24 24-24 46 0 8 6 10 12 8 8-2 12-8 12-16V36z" />
      <path d="M68 36c10 4 24 24 24 46 0 8-6 10-12 8-8-2-12-8-12-16V36z" />
      <path className="ac" d="M98 28a14 14 0 0 1 8 12M104 18a26 26 0 0 1 12 22" />
    </>
  ),
  // Older adult with joint pain: a walking cane beside a painful joint.
  "elder-cane": (
    <>
      <path d="M44 98V42a13 13 0 0 1 26 0" />
      <circle cx="90" cy="68" r="13" />
      <path d="M90 36v12M90 88v14" />
      <path className="ac" d="M72 56l-6-5M108 56l6-5M74 80l-6 4M106 80l6 4" />
    </>
  ),
  // Mixed hyperlipidemia: a blood drop beside fat droplets.
  "mixed-lipids": (
    <>
      <path d="M46 20s24 26 24 44a24 24 0 0 1-48 0c0-18 24-44 24-44z" />
      <path className="ac" d="M34 68a12 12 0 0 0 12 12" />
      <circle cx="92" cy="40" r="9" />
      <circle className="ac" cx="90" cy="78" r="13" />
      <path d="M86 78h8" />
    </>
  ),
  // Diabetes complication checks: an eye with a completed-check badge.
  "complication-checks": (
    <>
      <path d="M10 50c12-18 28-28 48-28s36 10 48 28c-12 18-28 28-48 28S22 68 10 50z" />
      <circle cx="58" cy="50" r="12" />
      <circle className="ac" cx="58" cy="50" r="4" />
      <circle cx="88" cy="90" r="14" />
      <path className="ac" d="M81 90l5 5 9-10" />
    </>
  ),
  // Health check after 50: a clipboard with ticks and a pulse line.
  "health-clipboard": (
    <>
      <rect x="26" y="26" width="52" height="72" rx="8" />
      <rect x="42" y="16" width="20" height="14" rx="4" />
      <path className="ac" d="M36 52l5 5 8-9M36 76l5 5 8-9" />
      <path d="M56 54h14M56 78h14" />
      <path className="ac" d="M84 52h6l4-9 6 18 4-9h8" />
    </>
  ),
  // Sleep apnoea: a crescent moon above a breathing trace with a pause.
  "sleep-wave": (
    <>
      <path d="M62 20a34 34 0 1 0 26 54A28 28 0 0 1 62 20z" />
      <path className="ac" d="M86 20h12L86 34h12" />
      <path d="M10 100h22l5-10 7 18 7-14 5 6h12" />
      <path className="ac" d="M80 100h30" strokeDasharray="3 4" />
    </>
  ),
  // Acidity and bloating: a stomach with rising bubbles.
  "stomach-acid": (
    <>
      <path d="M50 18v16c0 8-4 12-12 18-10 8-14 20-8 32 6 12 22 16 36 10 14-6 20-18 16-30-4-10-14-14-22-18-6-3-8-7-8-12V18" />
      <path d="M62 18v12" />
      <circle className="ac" cx="56" cy="74" r="4" />
      <circle className="ac" cx="70" cy="64" r="3" />
      <circle className="ac" cx="66" cy="84" r="3" />
    </>
  ),
  // Night asthma: a crescent moon above lungs with wheeze lines.
  "night-wheeze": (
    <>
      <path d="M44 14a24 24 0 1 0 22 34A20 20 0 0 1 44 14z" />
      <path d="M60 60v14c-8 0-14 6-14 16 0 8 6 12 14 8" />
      <path d="M68 60v14c8 0 14 6 14 16 0 8-6 12-14 8" />
      <path d="M60 74h8" />
      <path className="ac" d="M92 70q6 4 0 8t0 8M100 66q6 6 0 12t0 12" />
    </>
  ),
  // Medicines review: a weekly pill organiser with one cell ticked.
  "pill-organiser": (
    <>
      <rect x="12" y="38" width="96" height="48" rx="8" />
      <path d="M44 38v48M76 38v48" />
      <circle cx="28" cy="62" r="6" />
      <path d="M58 56h4M60 54v4" />
      <path className="ac" d="M84 62l5 5 11-12" />
      <path d="M32 24h56" />
      <path className="ac" d="M44 100h32" />
    </>
  ),
  // Fluctuating sugar: a wave swinging between high and low bands with a drop.
  "glucose-swings": (
    <>
      <path d="M12 30h96M12 90h96" strokeDasharray="4 5" />
      <path d="M14 62c10-40 20-40 28 0s18 40 28 0 18-30 26-6" />
      <path className="ac" d="M96 46s9 10 9 17a9 9 0 0 1-18 0c0-7 9-17 9-17z" />
    </>
  ),
  // Family heart disease: a heart above a small family tree.
  "family-heart": (
    <>
      <path d="M60 52C34 34 36 12 50 12c6 0 10 4 10 8 0-4 4-8 10-8 14 0 16 22-10 40z" />
      <path d="M60 52v14M60 66H34M60 66h26" />
      <circle cx="34" cy="80" r="8" />
      <circle cx="86" cy="80" r="8" />
      <path className="ac" d="M34 88v12M86 88v12M60 66v34" />
      <circle className="ac" cx="60" cy="106" r="5" />
    </>
  ),
  // Sudden BP spike: a gauge dial with a spiking pulse line.
  "bp-spike": (
    <>
      <path d="M20 78a40 40 0 0 1 80 0" />
      <path d="M28 78h6M86 78h6M60 38v6M36 50l4 4M84 50l-4 4" />
      <path className="ac" d="M60 78L82 52" />
      <circle cx="60" cy="78" r="4" />
      <path className="ac" d="M12 100h24l6-12 8 22 8-16 6 6h44" />
    </>
  ),
  // Diabetes without more medicines: a plate with cutlery and a glucose drop.
  "lifestyle-plate": (
    <>
      <circle cx="60" cy="50" r="26" />
      <circle cx="60" cy="50" r="14" />
      <path d="M20 22v26M15 22v10a5 5 0 0 0 10 0V22M20 48v38" />
      <path d="M100 22c-7 6-7 22 0 30v34" />
      <path className="ac" d="M60 92s8 9 8 15a8 8 0 0 1-16 0c0-6 8-15 8-15z" />
    </>
  ),
  // Cholesterol despite diet: an apple holding a lipid drop.
  "diet-lipid": (
    <>
      <path d="M60 36c-10-8-32-4-32 18 0 22 14 40 32 32 18 8 32-10 32-32 0-22-22-26-32-18z" />
      <path d="M60 36c0-8 4-14 10-18" />
      <path className="ac" d="M66 20c8-2 16 2 18 10-8 2-16-2-18-10z" />
      <path className="ac" d="M60 54s11 13 11 22a11 11 0 0 1-22 0c0-9 11-22 11-22z" />
    </>
  ),
  // Elderly BP medicines: a standing figure with a falling pressure arrow.
  "standing-bp": (
    <>
      <circle cx="40" cy="22" r="9" />
      <path d="M40 31v32M40 63L28 98M40 63l12 35M26 46h28" />
      <path className="ac" d="M86 20v46M76 56l10 12 10-12" />
      <path d="M70 92h32" />
    </>
  ),
  // Pneumonia: two lungs with a thermometer between them.
  "chest-fever": (
    <>
      <path d="M40 28v14c0 10-12 14-16 26-4 10 2 20 12 20 8 0 8-6 8-12V46" />
      <path d="M80 28v14c0 10 12 14 16 26 4 10-2 20-12 20-8 0-8-6-8-12V46" />
      <path className="ac" d="M56 20a4 4 0 0 1 8 0v38a9 9 0 1 1-8 0z" />
    </>
  ),
  // Low haemoglobin and tiredness: a low battery with a blood drop.
  "tired-battery": (
    <>
      <rect x="12" y="44" width="72" height="40" rx="8" />
      <path d="M84 56h8v16h-8" />
      <path className="ac" d="M22 56v16h12V56z" />
      <path d="M102 20s10 12 10 20a10 10 0 0 1-20 0c0-8 10-20 10-20z" />
    </>
  ),
  // High sugar without sweets: a bowl of rice with steam.
  "rice-bowl": (
    <>
      <path d="M14 64h92c0 22-18 38-46 38S14 86 14 64z" />
      <path d="M32 64c4-14 16-22 28-22s24 8 28 22" />
      <path d="M42 102h36" />
      <path className="ac" d="M44 32c-4-4 4-8 0-14M60 32c-4-4 4-8 0-14M76 32c-4-4 4-8 0-14" />
    </>
  ),
  // Cholesterol medicine: a shield protecting a tablet.
  "statin-shield": (
    <>
      <path d="M60 10l38 12v28c0 26-16 42-38 52-22-10-38-26-38-52V22z" />
      <path className="ac" d="M44 66l22-22a9 9 0 0 1 13 13L57 79a9 9 0 0 1-13-13z" />
      <path className="ac" d="M55 55l13 13" />
    </>
  ),
  // Unexplained symptoms: a magnifier over a cross.
  "symptom-search": (
    <>
      <circle cx="52" cy="50" r="30" />
      <path d="M74 72l26 30" />
      <path className="ac" d="M52 34v32M36 50h32" />
    </>
  ),
  // Joint pain: femur and tibia with pain marks at the joint.
  "joint-bones": (
    <>
      <path d="M46 10v34c0 8 6 12 14 12s14-4 14-12V10" />
      <path d="M48 106V76c0-8 4-12 12-12s12 4 12 12v30" />
      <path className="ac" d="M88 46l12-8M92 60h14M88 74l12 8" />
    </>
  ),
  // Bowel and gut bacteria: a winding gut tube with bacteria dots.
  "gut-tract": (
    <>
      <path d="M22 24h74a10 10 0 0 1 0 22H34a10 10 0 0 0 0 22h62a10 10 0 0 1 0 22H22" />
      <circle className="ac" cx="40" cy="35" r="3" />
      <circle className="ac" cx="62" cy="35" r="3" />
      <circle className="ac" cx="80" cy="57" r="3" />
      <circle className="ac" cx="52" cy="79" r="3" />
      <circle className="ac" cx="74" cy="79" r="3" />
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
