"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { requestAppointment, type BookingState } from "@/app/actions/booking";
import {
  BOOKING_REASONS,
  CONSENT_TEXT,
  GUARDIAN_TEXT,
  NO_MEDICAL_NOTE,
  dateLimits,
  readBookingForm,
  validateBooking,
  type FieldError,
} from "@/lib/booking";
import { site } from "@/lib/site-config";
import { bookingWhatsappUrl } from "@/lib/whatsapp";
import { pageType, track } from "@/lib/analytics";
import { Icon } from "@/lib/icons";

const FIELD_ID: Record<string, string> = {
  patient_name: "b-name",
  mobile: "b-mob",
  age: "b-age",
  pref_date: "b-date",
  under18: "b-u18",
  guardian_name: "b-guardian",
  consent: "b-consent",
  submit: "book",
};

export const BOOK_REASONS = BOOKING_REASONS;

/**
 * Appointment request form (7.3). With JavaScript the request opens in
 * WhatsApp already written — the patient presses Send there, and the
 * site sends or stores nothing itself. Without JavaScript the form
 * posts to the Server Action, which re-validates and redirects to the
 * same wa.me URL. The guardian row is always in the HTML, revealed by
 * :has().
 */
export function BookingForm({
  defaultReason,
  sourcePage = "/contact/",
}: {
  defaultReason?: string;
  sourcePage?: string;
}) {
  const [state, action] = useActionState<BookingState | null, FormData>(
    requestAppointment,
    null,
  );
  const [jsErrors, setJsErrors] = useState<FieldError[]>([]);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const errors = jsErrors.length > 0 ? jsErrors : (state?.errors ?? []);
  const v = state?.values ?? {};
  const errRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (errors.length > 0) errRef.current?.focus();
  }, [errors.length]);

  useEffect(() => {
    if (sentUrl) sentRef.current?.focus();
  }, [sentUrl]);

  useEffect(() => {
    // Fresh limits on mount — SSG markup must not bake them.
    if (dateRef.current) {
      const { min, max } = dateLimits();
      dateRef.current.min = min;
      dateRef.current.max = max;
    }
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const honeypot = fd.get("website");
    if (typeof honeypot === "string" && honeypot.trim() !== "") return;

    const values = readBookingForm(fd);
    const errs = validateBooking(values, fd.get("consent") === "on");
    if (errs.length > 0) {
      setJsErrors(errs);
      return;
    }
    setJsErrors([]);

    const url = bookingWhatsappUrl(values);
    // Synchronous open keeps the user gesture so no popup blocker fires.
    // The noopener feature string makes window.open return null, so the
    // handle is severed manually instead — null then really means blocked.
    if (window.matchMedia("(pointer: coarse)").matches) {
      window.location.href = url;
    } else {
      const w = window.open(url, "_blank");
      if (w) w.opener = null;
      else window.location.href = url;
    }
    setSentUrl(url);
    track("whatsapp_click", { page_type: pageType(), placement: "booking_form" });
    track("generate_lead", { form_type: "booking_whatsapp" });
  }

  return (
    <form className="bform" id="book" action={action} onSubmit={onSubmit}>
      {errors.length > 0 ? (
        <div className="bform-errors" role="alert" tabIndex={-1} ref={errRef}>
          <b>Please check the form</b>
          <ul>
            {errors.map((e) => (
              <li key={e.field}>
                <a href={`#${FIELD_ID[e.field] ?? "book"}`}>{e.message}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <input type="hidden" name="source_page" value={sourcePage} />
      <div className="hp" aria-hidden="true">
        <label htmlFor="b-website">Website</label>
        <input id="b-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="f">
        <label htmlFor="b-name">Patient name</label>
        <input
          id="b-name"
          name="patient_name"
          autoComplete="name"
          placeholder="Full name"
          required
          defaultValue={v.patientName}
        />
      </div>
      <div className="f">
        <label htmlFor="b-mob">Mobile number</label>
        <div className="pre">
          <span>+968</span>
          <input
            id="b-mob"
            name="mobile"
            inputMode="tel"
            autoComplete="tel"
            placeholder="9XXX XXXX"
            required
            defaultValue={v.mobile}
          />
        </div>
        <small className="fnote">Visiting Oman? Include your country code instead.</small>
      </div>
      <div className="f half">
        <label htmlFor="b-age">Age</label>
        <div className="pre">
          <input
            id="b-age"
            name="age"
            inputMode="numeric"
            placeholder="45"
            required
            defaultValue={v.age}
          />
          <select id="b-ageu" name="age_unit" aria-label="Age unit" defaultValue={v.ageUnit}>
            <option>Years</option>
            <option>Months</option>
          </select>
        </div>
      </div>
      <div className="f half">
        <label htmlFor="b-reason">Reason for visit</label>
        <select id="b-reason" name="reason" defaultValue={v.reason ?? defaultReason}>
          {BOOKING_REASONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="f half">
        <label htmlFor="b-date">Preferred date</label>
        <input id="b-date" name="pref_date" type="date" ref={dateRef} defaultValue={v.prefDate} />
        <small className="fnote">
          {site.hoursClosed}
        </small>
      </div>
      <div className="f half">
        <label htmlFor="b-time">Time of day</label>
        <select id="b-time" name="time_of_day" defaultValue={v.timeOfDay}>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>
      </div>
      <label className="chk" htmlFor="b-u18">
        <input type="checkbox" id="b-u18" name="under18" defaultChecked={v.under18 === "on"} />
        <span>The patient is under 18 (a parent or guardian must fill this form)</span>
      </label>
      <div className="f g-block">
        <label htmlFor="b-guardian">Parent or guardian name</label>
        <input
          id="b-guardian"
          name="guardian_name"
          autoComplete="off"
          placeholder="Guardian full name"
          defaultValue={v.guardianName}
        />
        <small className="fnote">{GUARDIAN_TEXT}</small>
      </div>
      <label className="chk" htmlFor="b-consent">
        <input
          type="checkbox"
          id="b-consent"
          name="consent"
          required
          defaultChecked={v.consent === "on"}
        />
        <span>
          {CONSENT_TEXT.replace("privacy policy.", "")}
          <Link href="/privacy-policy/">privacy policy</Link>.
        </span>
      </label>
      <p className="fnote">{NO_MEDICAL_NOTE}</p>
      {sentUrl ? (
        <div className="info-card bform-sent" role="status" aria-live="polite">
          <span className="ic">
            <Icon name="check" size={24} />
          </span>
          <h3 tabIndex={-1} ref={sentRef}>
            Your message is ready in WhatsApp
          </h3>
          <p>
            Press Send in WhatsApp to request your appointment. Dr. James&rsquo;s team will
            confirm your time by WhatsApp or phone.
          </p>
          <div className="btns">
            <a
              className="btn wa-btn"
              href={sentUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} /> Open WhatsApp again
            </a>
            <button
              type="button"
              className="qbtn"
              onClick={() => {
                setSentUrl(null);
                document.getElementById("b-name")?.focus();
              }}
            >
              Edit details
            </button>
          </div>
          <p>
            No WhatsApp?{" "}
            <a className="link" href={site.phoneTel}>
              Call {site.phoneDisplay}
            </a>
          </p>
        </div>
      ) : (
        <>
          <button className="btn btn-p" type="submit">
            <Icon name="whatsapp" size={18} /> Send on WhatsApp
          </button>
          <p className="fnote">
            WhatsApp opens with your details written for you. Press Send in WhatsApp to
            finish.
          </p>
        </>
      )}
    </form>
  );
}
