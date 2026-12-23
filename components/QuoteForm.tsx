"use client";

import { useState, type FormEvent } from "react";

type Errors = Partial<Record<"name" | "phone" | "email" | "trade" | "area", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Please enter your name.";
    if (!get("phone")) next.phone = "Please enter a phone number.";
    if (!EMAIL_RE.test(get("email"))) next.email = "Please enter a valid email address.";
    if (!get("trade")) next.trade = "Please choose your trade.";
    if (!get("area")) next.area = "Please enter your area.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      document.getElementById(firstKey)?.focus();
      return;
    }

    // No backend is connected yet. Connect this to your CRM or form service.
    setSent(true);
    e.currentTarget.reset();
  }

  const invalid = (key: keyof Errors) => (errors[key] ? "field is-invalid" : "field");

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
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
          What do you need?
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
        <label htmlFor="message">Anything we should know?</label>
        <textarea
          id="message"
          name="message"
          placeholder="Current website, goals, jobs you want more of"
        />
      </div>

      <div>
        <button className="btn btn--dark" type="submit">
          Send my enquiry <span className="arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>

      {sent && (
        <p className="form-success" role="status">
          Thanks. We have your details and will be in touch within one working
          day.
        </p>
      )}
    </form>
  );
}
