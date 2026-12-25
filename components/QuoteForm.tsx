"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import {
  issueFormToken,
  submitEnquiry,
  type EnquiryErrors,
  type EnquiryState,
} from "@/app/actions/enquiry";

const initial: EnquiryState = { status: "idle" };

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: { sitekey: string; callback?: (token: string) => void },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export default function QuoteForm({
  turnstileSiteKey,
}: {
  turnstileSiteKey?: string;
}) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initial);
  const [formToken, setFormToken] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const errors: EnquiryErrors = state.errors ?? {};

  useEffect(() => {
    let cancelled = false;
    issueFormToken().then((token) => {
      if (!cancelled) setFormToken(token);
    });
    return () => {
      cancelled = true;
    };
  }, [state.status]);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current || widgetId.current) return;
      widgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"]',
    );
    if (existing) {
      existing.addEventListener("load", renderWidget);
      return () => existing.removeEventListener("load", renderWidget);
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.addEventListener("load", renderWidget);
    document.head.appendChild(script);
    return () => script.removeEventListener("load", renderWidget);
  }, [turnstileSiteKey]);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      if (widgetId.current && window.turnstile) {
        window.turnstile.reset(widgetId.current);
      }
    } else if (state.errors) {
      const firstKey = Object.keys(state.errors)[0];
      if (firstKey) document.getElementById(firstKey)?.focus();
    }
  }, [state]);

  const invalid = (key: keyof EnquiryErrors) => (errors[key] ? "field is-invalid" : "field");
  const describedBy = (key: keyof EnquiryErrors) => (errors[key] ? `${key}-error` : undefined);

  return (
    <form ref={formRef} className="form" action={formAction} noValidate>
      {state.status === "error" && state.message && (
        <p className="form-error" role="alert">
          {state.message}
        </p>
      )}

      <input type="hidden" name="form_token" value={formToken} />

      {/* Honeypot: hidden from people, filled in only by bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row">
        <div className={invalid("name")}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
          {errors.name && (
            <span className="error" id="name-error">
              {errors.name}
            </span>
          )}
        </div>
        <div className={invalid("phone")}>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
          />
          {errors.phone && (
            <span className="error" id="phone-error">
              {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className={invalid("email")}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
        />
        {errors.email && (
          <span className="error" id="email-error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-row">
        <div className={invalid("trade")}>
          <label htmlFor="trade">Your trade</label>
          <select
            id="trade"
            name="trade"
            defaultValue=""
            aria-invalid={Boolean(errors.trade)}
            aria-describedby={describedBy("trade")}
          >
            <option value="">Choose one</option>
            <option>Electrician</option>
            <option>Plumber</option>
            <option>Roofer</option>
            <option>Builder</option>
            <option>Landscaper</option>
            <option>Other trade</option>
          </select>
          {errors.trade && (
            <span className="error" id="trade-error">
              {errors.trade}
            </span>
          )}
        </div>
        <div className={invalid("area")}>
          <label htmlFor="area">Town or area you cover</label>
          <input
            id="area"
            name="area"
            type="text"
            maxLength={120}
            aria-invalid={Boolean(errors.area)}
            aria-describedby={describedBy("area")}
          />
          {errors.area && (
            <span className="error" id="area-error">
              {errors.area}
            </span>
          )}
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
        <textarea
          id="message"
          name="message"
          maxLength={2000}
          placeholder="Current website, goals, jobs you want more of"
        />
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
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            style={{ width: 20, height: 20, minHeight: 20, marginTop: 3, flex: "0 0 auto" }}
          />
          <span>
            I agree that GritGrow can contact me about this enquiry using the details above. I can withdraw this at any
            time.
          </span>
        </label>
        {errors.consent && (
          <span className="error" id="consent-error">
            {errors.consent}
          </span>
        )}
        <p className="muted" style={{ fontSize: ".85rem", margin: 0 }}>
          We only use these details to reply to your enquiry. Read our{" "}
          <Link className="text-link" href="/privacy">
            privacy policy
          </Link>{" "}
          to see how we handle them and your rights.
        </p>
      </div>

      {turnstileSiteKey && <div ref={turnstileRef} className="turnstile" />}

      <div>
        <button className="btn btn--dark" type="submit" disabled={pending || !formToken}>
          {pending ? "Sending…" : "Send my enquiry"}{" "}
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
