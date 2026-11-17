"use server";

import { redirect } from "next/navigation";
import {
  readBookingForm,
  validateBooking,
  type BookingValues,
  type FieldError,
} from "@/lib/booking";
import { bookingWhatsappUrl } from "@/lib/whatsapp";

export interface BookingState {
  ok: boolean;
  errors?: FieldError[];
  values?: Record<string, string>;
}

function flatten(values: object, fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(values)) {
    if (typeof v === "string") out[k] = v;
    if (typeof v === "boolean") out[k] = v ? "on" : "";
  }
  out.consent = fd.get("consent") === "on" ? "on" : "";
  return out;
}

/**
 * No-JavaScript path for the booking form. The browser submit handler
 * normally opens WhatsApp itself; when JS is off this action re-runs
 * the same validation and redirects to the identical wa.me URL so the
 * site still never sends or stores the request.
 */
export async function requestAppointment(
  _prev: BookingState | null,
  formData: FormData,
): Promise<BookingState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") redirect("/contact/");

  const values: BookingValues = readBookingForm(formData);
  const errors = validateBooking(values, formData.get("consent") === "on");
  if (errors.length > 0) {
    return { ok: false, errors, values: flatten(values, formData) };
  }

  redirect(bookingWhatsappUrl(values));
}
