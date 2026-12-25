import QuoteForm from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Get a quote",
  description:
    "Request a free quote from GritGrow. Tell us your trade and area and we will come back within a day.",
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
          </aside>
        </div>
      </section>
    </main>
  );
}
