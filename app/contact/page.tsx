import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote",
  description:
    "Request a free quote from GritGrow. Tell us your trade and area and we will come back within a day.",
};

export default function ContactPage() {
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
          <QuoteForm />

          <aside className="grid" style={{ alignContent: "start" }}>
            <article className="card">
              <span className="num">Call</span>
              <h2>
                <a href={site.phoneHref} style={{ textDecoration: "none" }}>
                  {site.phone}
                </a>
              </h2>
              <p>Mon to Fri, 8am to 6pm.</p>
            </article>
            <article className="card">
              <span className="num">Email</span>
              <h2>
                <a
                  href={`mailto:${site.email}`}
                  style={{ textDecoration: "none", fontSize: "1.25rem" }}
                >
                  {site.email}
                </a>
              </h2>
              <p>We reply within one working day.</p>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}
