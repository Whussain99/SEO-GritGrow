"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { submitEnquiry, type EnquiryErrors, type EnquiryState } from "@/app/actions/enquiry";

const initial: EnquiryState = { status: "idle" };

export default function QuoteForm() {
  const [state, setState] = useState<EnquiryState>(initial);
  const [sending, setSending] = useState(false);
  const errors: EnquiryErrors = state.errors ?? {};

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    const result = await submitEnquiry(initial, new FormData(form));
    setSending(false);
    setState(result);

    if (result.status === "success") {
      form.reset();
    } else if (result.errors) {
      // Move focus to the first field with an error.
      const firstKey = Object.keys(result.errors)[0];
      document.getElementById(firstKey)?.focus();
    }
  }

  const invalid = (key: keyof EnquiryErrors) => (errors[key] ? "field is-invalid" : "field");

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {state.status === "error" && state.message && (
        <p className="form-error" role="alert">
          {state.message}
        </p>
      )}

      {/* Honeypot: hidden from people, filled in only by bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row">
        <div className={invalid("name")}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className={invalid("phone")}>
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>
      </div>

      <div className={invalid("email")}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-row">
        <div className={invalid("trade")}>
          <label htmlFor="trade">Your trade</label>
          <select id="trade" name="trade" defaultValue="">
            <option value="">Choose one</option>
            <option>Electrician</option>
            <option>Plumber</option>
            <option>Roofer</option>
            <option>Builder</option>
            <option>Landscaper</option>
            <option>Other trade</option>
          </select>
          {errors.trade && <span className="error">{errors.trade}</span>}
        </div>
        <div className={invalid("area")}>
          <label htmlFor="area">Town or area you cover</label>
          <input id="area" name="area" type="text" />
          {errors.area && <span className="error">{errors.area}</span>}
        </div>
      </div>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, fontSize: ".95rem", marginBottom: ".5rem" }}>
          What do you need? <span className="muted">(optional)</span>
        </legend>
        <div className="choice">
          {[
            ["s-web", "Website"],
            ["s-seo", "Local SEO"],
            ["s-ads", "Paid ads"],
            ["s-video", "Video"],
          ].map(([id, label]) => (
            <span key={id} style={{ display: "contents" }}>
              <input type="checkbox" id={id} name="services" value={label} />
              <label htmlFor={id}>{label}</label>
            </span>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="message">
          Anything else? <span className="muted">(optional)</span>
        </label>
        <textarea id="message" name="message" placeholder="Current website, goals, jobs you want more of" />
      </div>

      <div className={invalid("consent")} style={{ display: "grid", gap: ".5rem" }}>
        <label
          htmlFor="consent"
          style={{ display: "flex", gap: ".75rem", alignItems: "flex-start", fontWeight: 400, fontSize: ".95rem", cursor: "pointer" }}
        >
          <input
            id="consent"
            name="consent"
            type="checkbox"
            style={{ width: 20, height: 20, minHeight: 20, marginTop: 3, flex: "0 0 auto" }}
          />
          <span>
            I agree that GritGrow can contact me about this enquiry using the details above. I can withdraw this at any
            time.
          </span>
        </label>
        {errors.consent && <span className="error">{errors.consent}</span>}
        <p className="muted" style={{ fontSize: ".85rem", margin: 0 }}>
          We only use these details to reply to your enquiry. Read our{" "}
          <Link className="text-link" href="/privacy">
            privacy policy
          </Link>{" "}
          to see how we handle them and your rights.
        </p>
      </div>

      <div>
        <button className="btn btn--dark" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send my enquiry"}{" "}
          <span className="arrow" aria-hidden="true">
            &rarr;
          </span>
        </button>
      </div>

      {state.status === "success" && state.message && (
        <p className="form-success" role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}
