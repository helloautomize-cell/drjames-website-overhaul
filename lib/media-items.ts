import { publishedPostMeta } from "./content";
import { EXPLAINERS, byDate, topicById, type Explainer } from "./media";
import type { ExplainerItem } from "@/components/media/Lightbox";

/**
 * Adds the link target to each explainer: its Health Library guide when that
 * guide is published, otherwise its condition page.
 */
export function toItems(list: Explainer[] = EXPLAINERS, keepOrder = false): ExplainerItem[] {
  const live = new Set(publishedPostMeta().map((p) => p.slug));
  return (keepOrder ? [...list] : [...list].sort(byDate)).map((x) => {
    const guide = x.guide && live.has(x.guide);
    return {
      ...x,
      topicLabel: topicById(x.topic).label,
      href: guide ? `/health-library/${x.guide}/` : `/conditions/${x.condition}/`,
      hrefLabel: guide ? "Read the full guide" : "How Dr. James can help",
    };
  });
}
