/**
 * SEO helpers: per-page metadata and one JSON-LD @graph per page.
 * The SITE_INDEXABLE env var gates indexing: while it is unset or "false",
 * every page is noindex and robots.txt disallows all.
 */
import type { Metadata } from "next";
import { site } from "./site-config";
import type { Crumb } from "@/components/shell/Breadcrumbs";

export const SITE_URL = process.env.SITE_URL ?? "https://www.drjamesp.com";

export const siteIndexable = process.env.SITE_INDEXABLE === "true";

const robots = siteIndexable
  ? { index: true, follow: true }
  : { index: false, follow: false };

/** Must match the title template in app/layout.tsx. */
export const TITLE_SUFFIX = " | Dr. James";
const TITLE_MAX = 60;

export function pageMeta(
  title: string,
  description: string,
  path: string,
  opts: { noindex?: boolean | "follow"; ogType?: "website" | "profile" | "article" } = {},
): Metadata {
  // the layout template appends the brand suffix; skip it when the full
  // title would run past the length search results show
  const fitsSuffix = `${title}${TITLE_SUFFIX}`.length <= TITLE_MAX;
  return {
    title: fitsSuffix ? title : { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    robots:
      opts.noindex === "follow"
        ? { index: false, follow: true }
        : opts.noindex
          ? { index: false, follow: false }
          : robots,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: site.name,
      type: opts.ogType ?? "website",
      locale: "en_OM",
      // explicit: the root opengraph-image file does not apply to child
      // segments when openGraph is set per page
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

/* ---------- JSON-LD graph nodes ---------- */

const address = {
  "@type": "PostalAddress" as const,
  streetAddress: `${site.address.hospital}, ${site.address.street}`,
  addressLocality: "Muscat",
  postalCode: "133",
  addressCountry: "OM",
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** OpeningHoursSpecification entries derived from site.sessions. */
const openingHours = Object.entries(site.sessions).flatMap(([d, ss]) =>
  ss.map(([o, c]) => ({
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: DAY_NAMES[Number(d)],
    opens: `${String(o).padStart(2, "0")}:00`,
    closes: `${String(c).padStart(2, "0")}:00`,
  })),
);

/** Coordinates of the Google Maps pin embedded in site.mapsPlaceUrl. */
const geo = {
  "@type": "GeoCoordinates" as const,
  latitude: 23.5865399,
  longitude: 58.4108339,
};

/** The brand mark already shipped in /public; used for logo fields. */
const logo = {
  "@type": "ImageObject" as const,
  url: `${SITE_URL}/icons/icon-512.png`,
  width: 512,
  height: 602,
};

/** Schema.org MedicalSpecialty values for the areas the practice covers. */
const specialties = [
  "https://schema.org/PrimaryCare",
  "https://schema.org/Endocrine",
  "https://schema.org/Cardiovascular",
  "https://schema.org/Pulmonary",
  "https://schema.org/Renal",
  "https://schema.org/Gastroenterologic",
  "https://schema.org/Geriatric",
];

const physicianDescription = `${site.descriptor} in Muscat, Oman. ${site.commitment.line} ${site.title}. ${site.role}.`;

/** The doctor as a person: credentials, role and profiles. */
export const physicianNode = {
  "@type": "Person" as const,
  "@id": `${SITE_URL}/#dr-james`,
  name: site.name,
  alternateName: [site.logoName, site.shortName],
  honorificPrefix: "Dr.",
  jobTitle: `Specialist Internist; ${site.roleShort} and Head of Quality Control`,
  slogan: site.commitment.line,
  description: physicianDescription,
  url: `${SITE_URL}${site.profileUrl}`,
  image: `${SITE_URL}/images/doctor/d04-headshot.jpg`,
  // his own profiles and the Google Maps listing
  sameAs: [...site.social.map((s) => s.href), site.mapsPlaceUrl],
  worksFor: { "@id": `${SITE_URL}/#hospital` },
  workLocation: { "@id": `${SITE_URL}/#hospital` },
  knowsLanguage: site.languages,
  knowsAbout: site.knowsAbout,
  identifier: {
    "@type": "PropertyValue" as const,
    propertyID: "MOH Oman licence",
    value: site.licence.number,
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Vinayaka Missions Kirupananda Variyar Medical College, Tamil Nadu",
    },
    { "@type": "CollegeOrUniversity", name: "Cardiff University" },
    { "@type": "CollegeOrUniversity", name: "Vinayaka Missions University" },
    { "@type": "CollegeOrUniversity", name: "Coventry University" },
  ],
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MBBS Medicine, 2002" },
    { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MD Internal Medicine, Manipal, 2007" },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "MSc Diabetes, Cardiff University, 2014",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "MBA Hospital Management, Vinayaka Missions University, 2012",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "DBA Business Administration, Coventry University, 2024",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `Licence to practise: ${site.licence.specialty}`,
      identifier: site.licence.number,
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: site.licence.authority,
        department: {
          "@type": "GovernmentOrganization",
          name: site.licence.issuer,
        },
      },
    },
  ],
  memberOf: site.committees.map((c) => ({
    "@type": "Organization" as const,
    name: `${c}, ${site.hospital}`,
  })),
};

/** The hospital he consults at: a reference only, its own site is the source. */
export const hospitalNode = {
  "@type": "Hospital" as const,
  "@id": `${SITE_URL}/#hospital`,
  name: site.hospital,
  url: "https://www.brhoman.com/",
};

/** His practice as the one local listing on this site, matching Google Maps. */
export const practiceNode = {
  "@type": "IndividualPhysician" as const,
  "@id": `${SITE_URL}/#physician`,
  name: site.name,
  alternateName: site.logoName,
  description: `${site.title} at ${site.hospital}, Muscat.`,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/doctor/d04-headshot.jpg`,
  logo,
  telephone: site.phoneDisplay.replace(/\s/g, ""),
  email: site.email,
  medicalSpecialty: specialties,
  practicesAt: { "@id": `${SITE_URL}/#hospital` },
  address,
  geo,
  hasMap: site.mapsUrl,
  sameAs: [site.mapsPlaceUrl],
  openingHoursSpecification: openingHours,
  contactPoint: {
    "@type": "ContactPoint" as const,
    contactType: "appointments",
    telephone: site.phoneDisplay.replace(/\s/g, ""),
    email: site.email,
    url: `${SITE_URL}/contact/`,
    availableLanguage: site.languages,
  },
};

/** The About page as a profile of the doctor. */
export const profilePageNode = (url: string, name: string) => ({
  "@type": "ProfilePage" as const,
  "@id": `${SITE_URL}${url}#webpage`,
  url: `${SITE_URL}${url}`,
  name,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#dr-james` },
});

export const websiteNode = {
  "@type": "WebSite" as const,
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: site.name,
  alternateName: site.shortName,
  publisher: { "@id": `${SITE_URL}/#dr-james` },
};

export const breadcrumbNode = (items: Crumb[], path: string) => ({
  "@type": "BreadcrumbList" as const,
  "@id": `${SITE_URL}${path}#breadcrumb`,
  itemListElement: items.map((c, i) => ({
    "@type": "ListItem" as const,
    position: i + 1,
    name: c.label,
    // the last crumb is the current page — its item is the canonical URL
    item: c.href ? `${SITE_URL}${c.href}` : `${SITE_URL}${path}`,
  })),
});

export const medicalWebPageNode = (
  url: string,
  name: string,
  about: Record<string, unknown> | undefined,
  lastReviewed: string,
) => ({
  "@type": "MedicalWebPage" as const,
  "@id": `${SITE_URL}${url}#webpage`,
  url: `${SITE_URL}${url}`,
  name,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: about ?? { "@id": `${SITE_URL}/#dr-james` },
  // review attribution is emitted only when a real review date is recorded
  ...(realDate(lastReviewed)
    ? { reviewedBy: { "@id": `${SITE_URL}/#dr-james` }, lastReviewed }
    : {}),
});

export const medicalConditionNode = (
  url: string,
  name: string,
  description: string,
  alternateName: string[] = [],
) => ({
  "@type": "MedicalCondition" as const,
  "@id": `${SITE_URL}${url}#condition`,
  name,
  ...(alternateName.length ? { alternateName } : {}),
  description,
  url: `${SITE_URL}${url}`,
});

export const faqPageNode = (url: string, faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage" as const,
  "@id": `${SITE_URL}${url}#faq`,
  isPartOf: { "@id": `${SITE_URL}${url}#webpage` },
  mainEntity: faqs
    .filter((f) => !f.q.includes("[CONFIRM") && !f.a.includes("[CONFIRM"))
    .map((f) => ({
      "@type": "Question" as const,
      name: f.q,
      acceptedAnswer: { "@type": "Answer" as const, text: f.a },
    })),
});

const realDate = (d: string | null | undefined): d is string =>
  !!d && d !== "draft" && !d.includes("[CONFIRM");

/** BlogPosting for a guide; every date field is omitted unless it is real. */
export const blogPostingNode = (opts: {
  url: string;
  heading: string;
  description: string;
  image?: string | null;
  datePublished?: string | null;
  dateModified?: string | null;
  lastReviewed?: string | null;
  about?: Record<string, unknown>;
  /** The guide's named sources, emitted as schema.org citation. */
  citations?: { name: string; url: string }[];
}) => ({
  "@type": "BlogPosting" as const,
  "@id": `${SITE_URL}${opts.url}#post`,
  headline: opts.heading,
  description: opts.description,
  url: `${SITE_URL}${opts.url}`,
  ...(opts.image ? { image: `${SITE_URL}${opts.image}` } : {}),
  ...(realDate(opts.datePublished) ? { datePublished: opts.datePublished } : {}),
  ...(realDate(opts.dateModified) ? { dateModified: opts.dateModified } : {}),
  // review attribution is emitted only when a real review date is recorded
  ...(realDate(opts.lastReviewed)
    ? { lastReviewed: opts.lastReviewed, reviewedBy: { "@id": `${SITE_URL}/#dr-james` } }
    : {}),
  // @id merges this with the Person node; name and url are
  // inline so the Article fields resolve even without @id dereferencing
  author: {
    "@type": "Person" as const,
    "@id": `${SITE_URL}/#dr-james`,
    name: site.name,
    url: `${SITE_URL}${site.profileUrl}`,
  },
  publisher: {
    "@type": "Person" as const,
    "@id": `${SITE_URL}/#dr-james`,
    name: site.name,
  },
  isPartOf: { "@id": `${SITE_URL}/#website` },
  ...(opts.about ? { about: opts.about } : {}),
  ...(opts.citations?.length
    ? {
        citation: opts.citations.map((c) => ({
          "@type": "CreativeWork" as const,
          name: c.name,
          url: c.url,
        })),
      }
    : {}),
});

/** Renders one @graph per page. Never emits AggregateRating or Review. */
export function JsonLd({ graph }: { graph: Record<string, unknown>[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
    /</g,
    "\\u003c",
  );
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
