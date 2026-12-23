"use server";

import { site } from "@/lib/site";

export type EnquiryErrors = Partial<
  Record<"name" | "phone" | "email" | "trade" | "area" | "consent", string>
>;

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: EnquiryErrors;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRADES = ["Electrician", "Plumber", "Roofer", "Builder", "Landscaper", "Other trade"];
const SERVICES = ["Website", "Local SEO", "Paid ads", "Video"];

/** Single-line field: strip line breaks so nothing can inject extra email headers. */
function line(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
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

  const name = line(formData.get("name"), 100);
  const phone = line(formData.get("phone"), 30);
  const email = line(formData.get("email"), 200);
  const trade = line(formData.get("trade"), 60);
  const area = line(formData.get("area"), 120);
  const message = String(formData.get("message") ?? "").trim().slice(0, 2000);
  const services = formData
    .getAll("services")
    .map((v) => line(v, 40))
    .filter((v) => SERVICES.includes(v));
  const consent = formData.get("consent") === "on";

  const errors: EnquiryErrors = {};
  if (!name) errors.name = "Please enter your name.";
  if (!phone) errors.phone = "Please enter a phone number.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!TRADES.includes(trade)) errors.trade = "Please choose your trade.";
  if (!area) errors.area = "Please enter your area.";
  if (!consent) errors.consent = "Please tick the box so we can reply to you.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM; // e.g. "GritGrow <enquiries@gritgrow.co.uk>"
  const to = process.env.ENQUIRY_TO || site.email;

  if (!apiKey || !from) {
    console.error("Enquiry form not configured: set RESEND_API_KEY and ENQUIRY_FROM.");
    return {
      status: "error",
      message: `The form is not available right now. Please email us at ${site.email}.`,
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
        message: `We could not send your enquiry. Please try again, or email us at ${site.email}.`,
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
      message: `We could not send your enquiry. Please try again, or email us at ${site.email}.`,
    };
  }
}
