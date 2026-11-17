import { site } from "./site-config";
import { normaliseMobile, type BookingValues } from "./booking";

/**
 * Builds the pre-filled WhatsApp link for a page.
 * Message pattern: "Hello Dr. James, I would like to book a consultation
 * about <page>. My name is ".
 */
export function whatsappLink(about?: string): string {
  const message = about
    ? `Hello Dr. James, I would like to book a consultation about ${about}. My name is `
    : "Hello Dr. James, I would like to book a consultation. My name is ";
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Trim, collapse whitespace and strip the characters WhatsApp reads as
 * formatting (*bold*, _italic_, ~strike~) plus line breaks, so a typed
 * name cannot break the message layout. Capped at 80 characters.
 */
const cleanName = (s: string) =>
  s
    .replace(/[*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);

/**
 * wa.me URL carrying the appointment request as a ready-written message
 * for the patient to press Send on. Blocks are separated by one blank
 * line; the website itself sends and stores nothing.
 */
export function bookingWhatsappUrl(v: BookingValues): string {
  const age = `${v.age} ${v.ageUnit.toLowerCase()}`.replace(
    /^(1 \w+)s$/,
    "$1",
  );
  const mobile = normaliseMobile(v.mobile) ?? v.mobile;

  let date = "Flexible";
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.prefDate);
  if (dm) {
    date = new Date(Date.UTC(+dm[1], +dm[2] - 1, +dm[3])).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  const details = [
    `*Patient:* ${cleanName(v.patientName)}`,
    `*Age:* ${age}`,
    `*Mobile:* ${mobile}`,
    `*Reason:* ${v.reason}`,
    `*Preferred date:* ${date}`,
    `*Time of day:* ${v.timeOfDay}`,
  ].join("\n");

  const message = [
    "Hello Dr. James, I would like to request an appointment.",
    details,
    ...(v.under18 ? [`*Parent or guardian:* ${cleanName(v.guardianName)}`] : []),
    "I agree to be contacted about this appointment.\nSent from drjamesp.com",
  ].join("\n\n");

  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
