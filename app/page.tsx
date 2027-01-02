import { InlineCta } from "@/components/site/InlineCta";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { Commitment } from "@/components/home/Commitment";
import { RightDoctor } from "@/components/home/RightDoctor";
import { HowHeWorks } from "@/components/home/HowHeWorks";
import { MeetDrJames } from "@/components/home/MeetDrJames";
import { VisitBand } from "@/components/home/VisitBand";
import { ExplainedSection } from "@/components/home/ExplainedSection";

const ConditionsMosaic = dynamic(() =>
  import("@/components/home/ConditionsMosaic").then((m) => m.ConditionsMosaic),
);
const FirstVisit = dynamic(() =>
  import("@/components/home/FirstVisit").then((m) => m.FirstVisit),
);
import { LibraryHighlights } from "@/components/home/LibraryHighlights";
import { Faq, HOME_FAQS } from "@/components/sections/Faq";
import { site } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import {
  pageMeta,
  JsonLd,
  websiteNode,
  physicianNode,
  hospitalNode,
  practiceNode,
  medicalWebPageNode,
  faqPageNode,
} from "@/lib/seo";
const HOME_TITLE = `${site.name} | Internal Medicine, Muscat`;
const HOME_DESCRIPTION = `Head of Internal Medicine, ${site.hospital}, Muscat. ${site.commitment.line}`;

// experience years are calculated — re-render at most once a day so they
// roll over on 1 January without a rebuild
export const revalidate = 86400;

export const metadata: Metadata = pageMeta(HOME_TITLE, HOME_DESCRIPTION, "/");

export default function Home() {
  return (
    <main id="main">
      <JsonLd
        graph={[
          websiteNode,
          physicianNode,
          hospitalNode,
          practiceNode,
          medicalWebPageNode(
            "/",
            HOME_TITLE,
            undefined,
            "[CONFIRM]",
          ),
          faqPageNode(
            "/",
            HOME_FAQS.filter((f) => !f.confirm).map(({ q, a }) => ({ q, a })),
          ),
        ]}
      />
      <Hero />
      <Commitment />
      <ConditionsMosaic />
      <RightDoctor />
      <HowHeWorks />
      <ExplainedSection />
      <FirstVisit />
      <div className="container">
        <InlineCta
          title="Ready for that first visit?"
          text="A first consultation covers your history, a proper examination and the tests that actually matter. Book a time, or send a quick message first."
        />
      </div>
      <MeetDrJames />
      <LibraryHighlights />
      <VisitBand />

      <section className="sec" aria-labelledby="fq-h">
        <div className="container">
          <div className="faqgrid">
            <div>
              <span className="eyebrow">Questions</span>
              <h2 id="fq-h">
                Before you <em className="acc">come in</em>
              </h2>
              <p className="fsub">
                The practical things patients ask most. Can&rsquo;t find your answer? Message the
                clinic on WhatsApp.
              </p>
              <a
                className="btn btn-o"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#1f7a4d" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" />
                </svg>
                Message on WhatsApp
              </a>
            </div>
            <Faq />
          </div>
        </div>
      </section>
    </main>
  );
}
