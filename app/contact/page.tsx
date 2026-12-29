import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Get a Free Marketing Quote",
  description:
    "Get a free marketing quote for your trade business. Tell us your trade and area, and GritGrow will get back to you within a day.",
  path: "/contact",
});

export default function ContactPage() {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <h1>Let&apos;s get you booked.</h1>
          <p className="lead">Takes about two minutes. We reply within one working day.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <QuoteForm turnstileSiteKey={turnstileSiteKey} />

          <aside className="grid" style={{ alignContent: "start" }}>
            <article className="card">
              <span className="num">Quote form</span>
              <h2>Send an enquiry</h2>
              <p>
                Use the form on this page. We reply within one working day with a
                clear next step.
              </p>
            </article>
            <article className="card">
              <span className="num">What happens next</span>
              <h2>No pressure, no jargon</h2>
              <p>
                We start with a free 15-minute call about your trade, your area
                and the jobs you want more of. If we can help, you get a written
                plan with a fixed scope and price before any work starts.
              </p>
            </article>
            <article className="card">
              <span className="num">Good to include</span>
              <h2>Help us help you</h2>
              <p>
                Tell us your trade, the towns you cover, your website address if
                you have one, and how you get most of your work today. See{" "}
                <Link className="text-link" href="/services#packages">
                  packages and prices
                </Link>{" "}
                first if you like.
              </p>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}
