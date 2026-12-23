import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "GritGrow | Marketing for Tradesmen" },
  description: site.description,
};

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 data-hero-line>
              <span className="line">
                <span>More jobs.</span>
              </span>
              <span className="line">
                <span>Less chasing.</span>
              </span>
            </h1>
            <p className="lead" data-reveal>
              We build websites, get you found on Google and run ads that fill
              your diary. Built for plumbers, electricians, roofers and every
              trade that gets its hands dirty.
            </p>
            <div className="hero__ctas" data-reveal>
              <Link className="btn" href="/contact">
                Get a free quote{" "}
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <Link className="text-link" href="/services">
                See our services
              </Link>
            </div>
            <p className="hero__scroll">Scroll to explore</p>
          </div>
          <div className="hero__art" data-parallax aria-hidden="true">
            <span
              className="badge"
              style={{ top: "12%", left: "8%", transform: "rotate(-6deg)" }}
            >
              Google ranking
            </span>
            <span
              className="badge"
              style={{ bottom: "14%", right: "8%", transform: "rotate(5deg)" }}
            >
              More calls
            </span>
            <span className="big">GG</span>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 data-reveal>Everything you need to get found.</h2>
          <div className="grid grid--3" data-stagger>
            <article className="card">
              <span className="num">01</span>
              <h3>Websites that convert</h3>
              <p>
                Fast, mobile-first sites with clear quote buttons and tap-to-call
                on every page.
              </p>
            </article>
            <article className="card">
              <span className="num">02</span>
              <h3>Google visibility</h3>
              <p>
                Local SEO and a sharper Google Business Profile so you show up
                when people search near you.
              </p>
            </article>
            <article className="card">
              <span className="num">03</span>
              <h3>Ads that pay back</h3>
              <p>
                Targeted Google and social campaigns, tracked to enquiries, not
                vanity clicks.
              </p>
            </article>
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link className="text-link" href="/services">
              All services
            </Link>
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="wrap split">
          <div>
            <h2 data-reveal>Straight talk. Real results.</h2>
            <p className="lead" data-reveal>
              No jargon, no 12-month contracts to hide behind. You get a clear
              plan, honest reporting and a team that answers the phone.
            </p>
          </div>
          <div className="stats" data-stagger>
            <div className="stat">
              <div className="stat__n">
                00<span>+</span>
              </div>
              <div className="stat__l">Trades clients [replace]</div>
            </div>
            <div className="stat">
              <div className="stat__n">
                00<span>%</span>
              </div>
              <div className="stat__l">Average lift in enquiries [replace]</div>
            </div>
            <div className="stat">
              <div className="stat__n">00</div>
              <div className="stat__l">Websites launched [replace]</div>
            </div>
            <div className="stat">
              <div className="stat__n">
                24<span>h</span>
              </div>
              <div className="stat__l">Typical response time</div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 data-reveal>Four steps. No fluff.</h2>
          <div className="steps" data-stagger style={{ marginTop: "2.5rem" }}>
            <div className="step">
              <div>
                <h3>Discovery call</h3>
                <p>We learn your trade, your area and the jobs you want more of.</p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Build the plan</h3>
                <p>A fixed-scope proposal: website, search, ads or all three.</p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Launch</h3>
                <p>We build, test and go live with tracking on every enquiry.</p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Grow</h3>
                <p>Monthly reviews, honest numbers and changes that move the needle.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Ready for a fuller diary?</h2>
          <p className="lead" data-reveal>
            Tell us about your trade and area. We will come back with a plan
            within a day.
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
