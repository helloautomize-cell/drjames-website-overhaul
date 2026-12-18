import { explainersForCondition, topicById, TOPICS } from "@/lib/media";
import { toItems } from "@/lib/media-items";
import { ExplainerStrip } from "./ExplainerStrip";
import { MythCards } from "./MythCards";

/**
 * "Dr. James explains" block for a condition page. Fills itself from the
 * explainers tagged to the page (then its topic) and renders nothing when
 * there are none.
 */
export function ConditionExplains({ slug, heading }: { slug: string; heading: string }) {
  const items = toItems(explainersForCondition(slug, 10), true);
  if (!items.length) return null;
  const topic = TOPICS.find((t) => t.conditions.includes(slug));
  const label = topic ? topicById(topic.id).label : heading;

  return (
    <section className="mx-ex" aria-labelledby="mx-ex-h">
      <ExplainerStrip
        items={items}
        label={`Explainers by Dr. James on ${label.toLowerCase()}`}
        head={
          <>
            <span className="eyebrow">Dr. James explains</span>
            <h2 id="mx-ex-h">{label}, in pictures</h2>
          </>
        }
      />
      {slug === "diabetes-and-prediabetes" ? <MythCards /> : null}
    </section>
  );
}
