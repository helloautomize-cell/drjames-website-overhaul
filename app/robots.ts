import type { MetadataRoute } from "next";
import { SITE_URL, siteIndexable } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!siteIndexable) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/thank-you/", "/*?_rsc="],
      },
      {
        // Search engines, AI assistants and link-preview crawlers are welcome
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Googlebot-Video",
          "Google-Extended",
          "Bingbot",
          "Applebot",
          "Applebot-Extended",
          "DuckDuckBot",
          "DuckAssistBot",
          "YandexBot",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Meta-ExternalAgent",
          "Meta-ExternalFetcher",
          "Amazonbot",
          "MistralAI-User",
          "cohere-ai",
          "YouBot",
          "CCBot",
          "DiffBot",
          "Bytespider",
          "facebookexternalhit",
          "WhatsApp",
          "LinkedInBot",
          "Twitterbot",
        ],
        allow: "/",
        disallow: ["/thank-you/", "/*?_rsc="],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
