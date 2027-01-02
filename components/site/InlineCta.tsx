import { BookPill } from "@/components/site/BookPill";
import { whatsappLink } from "@/lib/whatsapp";

/** In-content booking prompt, placed right after the section it follows on from. */
export function InlineCta({ title, text, topic }: { title: string; text: string; topic?: string }) {
  return (
    <aside className="gd-midcta" aria-label="Book a consultation">
      <div>
        <b>{title}</b>
        <p>{text}</p>
      </div>
      <div className="gd-midcta-act">
        <BookPill />
        <a className="btn btn-gh" href={whatsappLink(topic)} target="_blank" rel="noopener">
          Ask on WhatsApp
        </a>
      </div>
    </aside>
  );
}
