"use server";

import {
  allowEnquiry,
  createFormToken,
  getRequestIp,
  turnstileConfigured,
  verifyFormTiming,
  verifyTurnstile,
} from "@/lib/form-security";

export type EnquiryErrors = Partial<
  Record<"name" | "phone" | "email" | "trade" | "area" | "consent" | "form", string>
>;

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: EnquiryErrors;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9()\s.-]{7,30}$/;
const TRADES = ["Electrician", "Plumber", "Roofer", "Builder", "Landscaper", "Other trade"];
const SERVICES = ["Website", "Local SEO", "Paid ads", "Video"];

const LIMITS = {
  name: 100,
  phone: 30,
  email: 200,
  trade: 60,
  area: 120,
  message: 2000,
  token: 200,
  turnstile: 4000,
} as const;

/** Single-line field: strip line breaks so nothing can inject extra email headers. */
function line(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, max);
}

export async function issueFormToken(): Promise<string> {
  return createFormToken();
}

export async function submitEnquiry(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // Honeypot: people never see this field, so anything typed in it is a bot.
  // Report success without sending so the bot learns nothing.
  if (formData.get("company_website")) {
    return { status: "success", message: "Thanks. We will be in touch." };
  }

  const ip = await getRequestIp();
  if (!(await allowEnquiry(ip))) {
    return {
      status: "error",
      message: "Please wait a few minutes before sending another enquiry.",
    };
  }

  const formToken = line(formData.get("form_token"), LIMITS.token);
  if (!verifyFormTiming(formToken)) {
    return {
      status: "error",
      message: "Please wait a moment and try sending the form again.",
    };
  }

  if (turnstileConfigured()) {
    const turnstileToken = line(formData.get("cf-turnstile-response"), LIMITS.turnstile);
    if (!(await verifyTurnstile(turnstileToken, ip))) {
      return {
        status: "error",
        message: "Please complete the spam check and try again.",
      };
    }
  }

  const name = line(formData.get("name"), LIMITS.name);
  const phone = line(formData.get("phone"), LIMITS.phone);
  const email = line(formData.get("email"), LIMITS.email);
  const trade = line(formData.get("trade"), LIMITS.trade);
  const area = line(formData.get("area"), LIMITS.area);
  const message = String(formData.get("message") ?? "")
    .trim()
    .slice(0, LIMITS.message);
  const services = formData
    .getAll("services")
    .map((v) => line(v, 40))
    .filter((v) => SERVICES.includes(v));
  const consent = formData.get("consent") === "on";

  const errors: EnquiryErrors = {};
  if (!name) errors.name = "Please enter your name.";
  if (!phone) errors.phone = "Please enter a phone number.";
  else if (!PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!TRADES.includes(trade)) errors.trade = "Please choose your trade.";
  if (!area) errors.area = "Please enter your area.";
  if (!consent) errors.consent = "Please tick the box so we can reply to you.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = process.env.ENQUIRY_TO;

  if (!apiKey || !from || !to) {
    console.error(
      "Enquiry form not configured: set RESEND_API_KEY, ENQUIRY_FROM and ENQUIRY_TO.",
    );
    return {
      status: "error",
      message: "The form is not available right now. Please try again later.",
    };
  }

  const text = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Trade: ${trade}`,
    `Area: ${area}`,
    `Services: ${services.length ? services.join(", ") : "None ticked"}`,
    "",
    "Message:",
    message || "(none)",
    "",
    "The enquirer ticked the consent box to be contacted about this enquiry.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry from ${name} (${trade})`,
        text,
      }),
    });

    if (!res.ok) {
      console.error("Resend rejected the enquiry email:", res.status, await res.text());
      return {
        status: "error",
        message: "We could not send your enquiry. Please try again later.",
      };
    }

    return {
      status: "success",
      message: "Thanks. We have your details and will be in touch within one working day.",
    };
  } catch (err) {
    console.error("Could not reach Resend:", err);
    return {
      status: "error",
      message: "We could not send your enquiry. Please try again later.",
    };
  }
}
