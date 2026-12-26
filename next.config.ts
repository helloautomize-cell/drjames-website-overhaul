import type { NextConfig } from "next";

const siteIndexable = process.env.SITE_INDEXABLE === "true";

/**
 * Content-Security-Policy. Third parties are only: GA4, Turnstile
 * (only when keys are configured), Google Maps (click-to-load frame),
 * Vercel Speed Insights (first-party /_vercel endpoints), WhatsApp
 * (form-action only — the no-JS booking path redirects to wa.me).
 */
const csp = [
  "default-src 'self'",
  // unsafe-eval only in dev — Turbopack HMR needs it; production stays strict
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://challenges.cloudflare.com",
  "frame-src https://www.google.com https://maps.google.com https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me https://api.whatsapp.com",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  // [CONFIRM] chips render in dev and preview builds only; inlined so client components see it too
  env: { NEXT_PUBLIC_SHOW_CONFIRM: process.env.VERCEL_ENV === "production" ? "0" : "1" },
  // cap static-gen workers: each OG image render loads native satori/vips,
  // and 7 parallel renders exhaust small CI/laptop memory budgets
  // inlineCss: the stylesheet ships inside the HTML instead of a separate
  // render-blocking request (mobile LCP). Remove this line to undo.
  experimental: { cpus: 3, inlineCss: true },
  trailingSlash: true,
  // Pages re-render hourly (Health Library guides release on their date), so
  // the files they read at request time must ship with the server functions.
  outputFileTracingIncludes: {
    "/**": [
      "./resources/content/**/*",
      "./resources/fonts/**/*",
      "./app/page.tsx",
      "./app/health-library/topic/[[]topic]/page.tsx",
    ],
  },
  poweredByHeader: false,
  // no dev indicator badge in dev/preview builds
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // whitelist every quality prop in use: 75 default, 80 GuideCover, 85 conditions, 90 hero cutout
    qualities: [75, 80, 85, 90],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [160, 240, 320, 400],
  },
  async redirects() {
    return [
      // Old WordPress URLs -> new structure (section 8.6)
      { source: "/about", destination: "/about-dr-james/", permanent: true },
      { source: "/services", destination: "/conditions/", permanent: true },
      { source: "/appointment", destination: "/contact/", permanent: true },
      { source: "/blog", destination: "/health-library/", permanent: true },
      {
        source: "/heart-disease-warning-signs",
        destination: "/health-library/heart-disease-warning-signs/",
        permanent: true,
      },
      {
        source: "/sleep-disorders",
        destination: "/health-library/common-sleep-disorders-symptoms-health-effects/",
        permanent: true,
      },
      {
        source: "/common-digestive-problems",
        destination: "/health-library/common-digestive-problems/",
        permanent: true,
      },
      { source: "/plan-your-visit", destination: "/your-visit/", permanent: true },
      // overlapping guides merged into the main guide for each topic
      {
        source: "/health-library/hypothyroidism-vs-hyperthyroidism",
        destination: "/health-library/hypothyroidism-vs-hyperthyroidism-symptoms/",
        permanent: true,
      },
      {
        source: "/health-library/sleep-disorders",
        destination: "/health-library/common-sleep-disorders-symptoms-health-effects/",
        permanent: true,
      },
      {
        source: "/health-library/asthma-symptoms-early-signs-common-triggers",
        destination: "/health-library/asthma-symptoms-triggers-relief/",
        permanent: true,
      },
      {
        source: "/health-library/can-fatty-liver-disease-be-reversed",
        destination: "/health-library/fatty-liver-disease-causes-symptoms-and-how-to-reverse-it/",
        permanent: true,
      },
      {
        source: "/health-library/what-causes-abdominal-pain",
        destination: "/health-library/abdominal-pain-causes-gastritis-treatment/",
        permanent: true,
      },
      {
        source: "/health-library/is-glp-1-medicine-worth-the-cost",
        destination: "/health-library/glp-1-diabetes-weight-loss-results-cost-side-effects/",
        permanent: true,
      },
      {
        source: "/health-library/glp-1-medicines-more-affordable-accessible",
        destination: "/health-library/glp-1-diabetes-weight-loss-results-cost-side-effects/",
        permanent: true,
      },
      { source: "/category/uncategorized", destination: "/health-library/", permanent: true },
      { source: "/author/:path*", destination: "/health-library/", permanent: true },
      // Old condition/service stubs land on the hub
      { source: "/services/:path*", destination: "/conditions/", permanent: true },
    ];
  },
  async rewrites() {
    // Old WordPress leftovers -> 410 Gone (app/api/gone/route.ts) so Google drops them fast.
    const gone = [
      "/wp-content/:path*",
      "/wp-includes/:path*",
      "/wp-admin/:path*",
      "/wp-json",
      "/wp-json/:path*",
      "/xmlrpc.php",
      "/wp-login.php",
      "/feed",
      "/:path*/feed",
    ];
    return { beforeFiles: gone.map((source) => ({ source, destination: "/api/gone" })) };
  },
  async headers() {
    return [
      // Share images and Markdown copies are for link previews and AI tools,
      // not search results: keep them out of Google's index.
      ...[
        "/opengraph-image",
        "/:path*/opengraph-image",
        "/twitter-image",
        "/:path*/twitter-image",
        "/og/:path*",
        "/:path(.*\\.md)",
      ].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      })),
      {
        // public/ assets are not content-hashed — cache 30d, not immutable
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/icons/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          // Belt-and-braces noindex until launch alongside meta robots
          ...(siteIndexable
            ? []
            : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
