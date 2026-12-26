import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Websites, Local SEO & Google Ads for Trades",
  description:
    "Websites, local SEO, Google Business Profile, Google Ads and video for plumbers, electricians, roofers and other trades. Fixed scopes and clear pricing.",
  path: "/services",
});

const services = [
  {
    title: "Websites",
    body: "Fast, mobile-first sites built around the enquiry. Quote forms, service pages for every job you do and proof that builds trust.",
    tag: "From a fixed price",
  },
  {
    title: "Local SEO and Google Business",
    body: 'We set up and sharpen your Google Business Profile, fix local search signals and build the pages that rank for "trade + town" searches.',
    tag: "Monthly",
  },
  {
    title: "Paid ads",
    body: "Google Search and social campaigns aimed at people ready to book. Every enquiry is tracked so you know what each pound returns.",
    tag: "Monthly + ad spend",
  },
  {
    title: "Video and social",
    body: "Short-form job videos, before and afters and reviews shot on site. Simple, honest content that makes you look as good as your work.",
    tag: "Per package",
  },
];

const steps = [
  {
    title: "15-minute call",
    sub: "Free and honest",
    body: "We learn your trade, your area and the jobs you want more of. No pitch, no pressure. You leave knowing what we would do and what it costs.",
    chip: "15 min",
    bars: ["70%", "45%", "86%"],
  },
  {
    title: "Fixed-scope plan",
    sub: "Clear before we start",
    body: "A written proposal with a fixed scope and price: website, search, ads or all three. Nothing hidden, nothing you have not agreed to.",
    chip: "Fixed price",
    bars: ["60%", "80%", "38%"],
  },
  {
    title: "Build and launch",
    sub: "Tracked from day one",
    body: "We build, test and go live, with every enquiry tracked back to its source so you know what is working.",
    chip: "Live",
    bars: ["92%", "64%", "76%"],
  },
  {
    title: "Grow",
    sub: "Honest monthly reviews",
    body: "Monthly reports with plain numbers, and changes that move the needle. If something is not working, we say so and fix it.",
    chip: "Monthly",
    bars: ["55%", "72%", "90%"],
  },
];

export default function ServicesPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <h1>Four ways to fill your diary.</h1>
          <p className="lead">
            Pick one service or combine them. Every project starts with a fixed
            scope and a clear price.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap grid grid--2" data-stagger>
          {services.map((s, i) => (
            <article className="card" key={s.title}>
              <span className="num">0{i + 1}</span>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              <span className="tag">{s.tag}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="how" aria-labelledby="how-title">
        <div className="wrap">
          <h2 className="how__title" id="how-title" data-reveal>
            How it works <span className="muted">Four steps</span>
          </h2>
          <div className="stack">
            {steps.map((s, i) => (
              <article
                className="stack__card"
                key={s.title}
                style={{ ["--i" as string]: i } as React.CSSProperties}
              >
                <div className="stack__text">
                  <span className="stack__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>
                    {s.title} <span className="muted">{s.sub}</span>
                  </h3>
                  <p>{s.body}</p>
                </div>
                <div className="stack__visual" aria-hidden="true">
                  <div className="mock">
                    <span className="chip">{s.chip}</span>
                    {s.bars.map((w, j) => (
                      <i key={j} style={{ ["--w" as string]: w } as React.CSSProperties} />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="how__cta">
            <Link className="btn btn--dark" href="/contact">
              Book your free call{" "}
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="wrap split">
          <div>
            <h2 data-reveal>Start small or go all in.</h2>
            <p className="lead" data-reveal>
              Prices are confirmed on the discovery call once we know your trade,
              area and goals.
            </p>
          </div>
          <div className="steps" data-stagger style={{ borderTopColor: "var(--paper)" }}>
            <div className="step">
              <div>
                <h3>Launch</h3>
                <p>A focused website and Google Business setup to get you found.</p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Grow</h3>
                <p>Website, local SEO and a monthly review with honest reporting.</p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Dominate</h3>
                <p>Everything above, plus ads, video and a dedicated account lead.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Not sure which one you need?</h2>
          <p className="lead" data-reveal>
            Tell us what you do and where. We will recommend the smallest plan
            that works.
          </p>
          <Link className="btn btn--dark" href="/contact" data-reveal>
            Get a free quote{" "}
            <span className="arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
