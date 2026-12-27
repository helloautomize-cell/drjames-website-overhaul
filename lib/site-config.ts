/**
 * Single source of truth for every fact on the site.
 * Single source of practice facts.
 * Items still open with the client are marked via `confirm`.
 */

const graduationYear = 2002;
// Dr. James, 17 Nov 2026: both counts are calculated and go up by one every
// 1 January.
const omanSince = 2010;
// Dr. James, 14 Dec 2026: sent his MOH Oman licence card. Issued by the
// Directorate General of Private Health Establishments, specialty Internal Medicine.
const licenceFacts = {
  number: "7728",
  authority: "Ministry of Health, Oman",
  issuer: "Directorate General of Private Health Establishments",
  specialty: "Internal Medicine",
} as const;

/**
 * Years in medicine and in Oman, computed from the two source years so every
 * surface (hero strip, About, structured data) always shows the same pair.
 * The year is read in Asia/Muscat so the counts roll over at midnight on
 * 1 January in Oman; the pages that show them re-render daily via `revalidate`.
 */
export function experience(
  year = Number(
    new Date().toLocaleString("en-GB", { timeZone: "Asia/Muscat", year: "numeric" }),
  ),
) {
  return { inMedicine: year - graduationYear, inOman: year - omanSince };
}

/**
 * Single source of truth for clinic hours: consulting sessions per weekday
 * (0 = Sunday … 6 = Saturday), [open, close) as 24h hours in Asia/Muscat.
 * Every hours display, the live-status chip and JSON-LD derive from this.
 */
const CLINIC_SESSIONS: Record<number, [number, number][]> = {
  0: [[9, 13], [17, 21]],
  1: [[9, 13], [17, 21]],
  2: [[9, 13], [17, 21]],
  3: [[9, 13], [17, 21]],
  4: [[9, 13], [17, 21]],
  5: [],
  6: [[9, 13], [17, 21]],
};

const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const fmtHour = (h: number) =>
  h === 12 ? "12 pm" : h < 12 ? `${h} am` : `${h - 12} pm`;
/** "9 am to 1 pm" / "5 to 9 pm" — shared meridiem is written once. */
const fmtPair = (o: number, c: number) =>
  o < 12 === c < 12 ? `${o % 12 === 0 ? 12 : o % 12} to ${fmtHour(c)}` : `${fmtHour(o)} to ${fmtHour(c)}`;
const fmtSessions = (s: [number, number][]) => s.map(([o, c]) => fmtPair(o, c)).join(" and ");
const range = (days: number[], names: string[]) =>
  days.length > 1 ? `${names[days[0]]} to ${names[days[days.length - 1]]}` : names[days[0]];

/** Consecutive weekday runs sharing a session pattern, in the Sat-first clinic week. */
function sessionGroups() {
  const groups: { days: number[]; sessions: [number, number][] }[] = [];
  for (const d of [6, 0, 1, 2, 3, 4, 5]) {
    const s = CLINIC_SESSIONS[d];
    const last = groups[groups.length - 1];
    if (last && JSON.stringify(last.sessions) === JSON.stringify(s)) last.days.push(d);
    else groups.push({ days: [d], sessions: s });
  }
  return groups;
}

const SESSION_GROUPS = sessionGroups();
const HOURS = SESSION_GROUPS.filter((g) => g.sessions.length)
  .map((g) => `${range(g.days, DAY_LONG)}, ${fmtSessions(g.sessions)}`)
  .join("; ");
const HOURS_SHORT = SESSION_GROUPS.filter((g) => g.sessions.length)
  .map((g) => `${range(g.days, DAY_SHORT)}, ${fmtSessions(g.sessions)}`)
  .join("; ");
const HOURS_CLOSED = SESSION_GROUPS.filter((g) => !g.sessions.length)
  .map((g) => `${range(g.days, DAY_LONG)} closed`)
  .join("; ");
/** Day/time rows for grid displays (visit card, your-visit). */
const HOURS_ROWS = SESSION_GROUPS.map((g) => ({
  days: range(g.days, DAY_SHORT),
  times: g.sessions.length
    ? g.sessions.map(([o, c]) => fmtPair(o, c).replace(" to ", " – ")).join(" + ")
    : "Closed",
  closed: !g.sessions.length,
}));

/**
 * True when the clinic has consulting sessions on the weekday of a
 * YYYY-MM-DD date. The weekday is read as UTC so the civil date the
 * patient picked never shifts into the day before or after.
 */
export function isClinicDay(dateStr: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!m) return false;
  const weekday = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
  return (CLINIC_SESSIONS[weekday] ?? []).length > 0;
}

/** A public social profile. `handle` renders after the label where present. */
export interface SocialLink {
  id: "linkedin" | "instagram" | "facebook";
  label: "LinkedIn" | "Instagram" | "Facebook";
  href: string;
  handle?: string;
}

/** A credential in the training ledger. `featured` lifts the headline one. */
export interface Training {
  abbr: string;
  subject: string;
  inst: string;
  featured?: boolean;
}

export const site = {
  name: "Dr. James Kumar Pallivathukkal",
  shortName: "Dr. James",
  logoName: "Dr. James Pallivathukkal",
  title: "Specialist in Internal Medicine and Diabetes",
  role: "Head of Internal Medicine and Head of Quality Control, Badr Al Samaa Royal Hospital, Muscat",
  roleShort: "Head of Internal Medicine",
  hospital: "Badr Al Samaa Royal Hospital",
  committees: ["Ethics Committee", "Infection Control Committee", "Pharmacy Council"],
  graduationYear,
  omanSince,
  get yearsInMedicine() {
    return experience().inMedicine;
  },
  sinceYear: graduationYear,
  get yearsInOman() {
    return experience().inOman;
  },
  award:
    "Associated with a Guinness World Records achievement for maximum diabetes patient screening at Badr Al Samaa Royal Hospital, 2025.",
  /** Degrees shown once, in the training ledger. `confirm` renders only outside production. */
  training: [
    {
      abbr: "MSc",
      subject: "Diabetes",
      inst: "Cardiff University, 2014",
      featured: true,
    },
    { abbr: "MD", subject: "Internal Medicine", inst: "Manipal, 2007" },
    {
      abbr: "MBBS",
      subject: "Medicine",
      inst: "Vinayaka Missions Kirupananda Variyar Medical College, Tamil Nadu, 2002",
    },
    {
      abbr: "MBA",
      subject: "Hospital management",
      inst: "Vinayaka Missions University, 2012",
    },
    {
      abbr: "DBA",
      subject: "Business administration",
      inst: "Coventry University, 2024",
    },
  ] as Training[],
  // names to be checked against certificates before launch
  furtherTraining: [
    "Physician Leadership, Stanford Medicine",
    "Leadership programme, NHS (Edward Jenner programme)",
    "Certificate course in Emergency Medicine, Apollo Hospitals and Medvarsity, India",
    "Certificate course in Rheumatology, IMA Delhi",
    "Medicine and the Arts, University of Cape Town",
    "Medical certification, Petroleum Development Oman (PDO)",
  ],
  quote:
    "Every patient deserves not only the right treatment but also the right understanding of their health. My goal is to empower patients through knowledge, prevention, and personalized care so they can live healthier and more fulfilling lives.",
  // Dr. James, 26 Dec 2026: his own wording for `line` and `signedLine`. Do not paraphrase.
  commitment: {
    eyebrow: "The commitment",
    heading: "Excellence, in every part of your care.",
    items: [
      {
        title: "Excellent medical care",
        proof: () => `${site.yearsInMedicine} years in medicine, ${site.yearsInOman} of them in Oman.`,
      },
      {
        title: "Excellent diabetes care",
        proof: () => "MSc Diabetes, Cardiff University, UK.",
      },
      {
        title: "Excellent internal medicine",
        proof: () => `Head of Internal Medicine, ${site.hospital}, Muscat.`,
      },
    ],
    line: "Committed to delivering excellence in patient care, diabetes management and internal medicine in a holistic manner.",
    signedLine: "Committed to delivering excellence in patient care, diabetes management and internal medicine in a holistic manner.",
  },
  descriptor: "Clinically skilled diagnostician and physician",
  reflection:
    "Years in medicine have taught me to be slower to judge and harder to rush, and more interested in who a patient is becoming than in who they have been.",
  // REVISIT: confirm address and coordinates against the new Maps pin (Oct 2026)
  address: {
    hospital: "Badr Al Samaa Royal Hospital",
    street: "Al Ghubrah Street",
    city: "Muscat 133",
    country: "Oman",
    plusCode: "HCP6+M8F",
  },
  mapsUrl: "https://maps.app.goo.gl/dNKkw9XcfZngPQG26",
  /** Canonical Google Maps listing for structured-data sameAs; `mapsUrl` stays
      the short share link used in visible links and share text. */
  mapsPlaceUrl:
    "https://www.google.com/maps/place/Dr+James+Pallivathukkal/@23.5865399,58.4108339,17z",
  phoneDisplay: "+968 9751 0975",
  phoneTel: "tel:+96897510975",
  whatsapp: "https://wa.me/96897510975",
  emailDisplay: "omanjamesp [at] gmail.com",
  email: "omanjamesp@gmail.com",
  /** Public social profiles confirmed by the agency, 27 Oct 2026. Display order
      everywhere: LinkedIn, Instagram, Facebook. There is no X, YouTube or
      TikTok account — do not add placeholders for them. */
  social: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dr-james-pallivathukkal-3b714b7b/",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/pallivathukkaljames/",
      handle: "@pallivathukkaljames",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/james.pallivathukkal.9/",
    },
  ] as SocialLink[],
  sessions: CLINIC_SESSIONS,
  hours: HOURS,
  hoursShort: HOURS_SHORT,
  hoursClosed: HOURS_CLOSED,
  hoursRows: HOURS_ROWS,
  timeZone: "Asia/Muscat",
  bookUrl: "/contact/#book",
  profileUrl: "/about-dr-james/",
  contactUrl: "/contact/",
  conditionsUrl: "/conditions/",
  visitUrl: "/your-visit/",
  faqsUrl: "/faqs/",
  libraryUrl: "/health-library/",
  legalLastUpdated: "20 November 2026",
  licence: {
    ...licenceFacts,
    short: `MOH Oman licence no. ${licenceFacts.number}`,
    full: `Licensed by the Ministry of Health, Oman (Directorate General of Private Health Establishments), licence no. ${licenceFacts.number}`,
  },
  get mohLicence() {
    return site.licence.number;
  },
  languages: ["English", "Arabic", "Hindi"],
  /** Topics for structured data: the specialty plus the conditions with a page on this site. */
  knowsAbout: [
    "Internal medicine",
    "Diabetes",
    "Management of infections",
    "Prediabetes",
    "High blood pressure",
    "High cholesterol",
    "Heart risk assessment",
    "Thyroid disorders",
    "Weight management",
    "Fatty liver",
    "Kidney problems",
    "Asthma",
    "Sleep apnoea",
    "Chest infections and pneumonia",
    "Fevers and infections",
    "Digestive problems",
    "Anaemia",
    "Care for older adults",
    "Preventive check-ups",
  ],
} as const;

export type Site = typeof site;
