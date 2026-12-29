import Link from "next/link";
import { pageMetadata, quoteHref, site } from "@/lib/site";
import { faqGroups } from "@/lib/faqs";
import CompareTable, { PRICES_CHECKED } from "@/components/CompareTable";
import FaqList from "@/components/FaqList";
import Packages from "@/components/Packages";

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

// Badges on the yellow GG panel. Each one links to the services page.
const heroBadges = [
  { label: "Google ranking", pos: { top: "8%", left: "7%" }, rotate: "-6deg" },
  { label: "Meta Ads", pos: { top: "21%", right: "6%" }, rotate: "4deg" },
  { label: "Website SEO", pos: { bottom: "21%", left: "6%" }, rotate: "-3deg" },
  { label: "More calls", pos: { bottom: "8%", right: "7%" }, rotate: "5deg" },
];

// One question per trade here; the Meta Ads page has the full list.
const homeFaqs = faqGroups.map((g) => ({ ...g, items: g.items.slice(0, 1) }));

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 data-hero-line>
              <span className="hero__kicker">Marketing agency for tradesmen</span>{" "}
              <span className="line">
                <span>More jobs.</span>
              </span>{" "}
              <span className="line">
                <span>Less chasing.</span>
              </span>
            </h1>
            <p className="lead" data-reveal>
              GritGrow is a UK marketing agency for tradesmen and tradespeople.
              We build websites, get you found on Google and run ads that fill
              your diary, for plumbers, electricians, roofers and every trade
              that gets its hands dirty.
            </p>
            <div className="hero__ctas" data-reveal>
              <Link className="btn" href={quoteHref}>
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
          <nav className="hero__art" data-parallax aria-label="Our services">
            {heroBadges.map((b) => (
              <Link
                key={b.label}
                className="badge"
                href="/services"
                style={{ ...b.pos, ["--r" as string]: b.rotate } as React.CSSProperties}
              >
                {b.label}
              </Link>
            ))}
            <span className="big" aria-hidden="true">
              GG
            </span>
          </nav>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 data-reveal>Everything you need to get found.</h2>
          <div className="grid grid--3" data-stagger>
            <article className="card">
              <span className="num">01</span>
              <h3>
                <Link href="/website-design-for-tradesmen">Websites that convert</Link>
              </h3>
              <p>
                Fast, mobile-first sites with a clear quote form on every page,
                so visitors can enquire without hunting for a contact route.
              </p>
            </article>
            <article className="card">
              <span className="num">02</span>
              <h3>
                <Link href="/seo-for-tradesmen">Google visibility</Link>
              </h3>
              <p>
                Local SEO and a sharper Google Business Profile so you show up
                when people search near you.
              </p>
            </article>
            <article className="card">
              <span className="num">03</span>
              <h3>
                <Link href="/meta-ads-for-tradespeople">Meta Ads</Link>
              </h3>
              <p>
                Targeted Facebook and Instagram ads, two new ones every month,
                tracked to enquiries, not vanity clicks.
              </p>
            </article>
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link className="text-link" href="/services">
              All services
            </Link>{" "}
            &nbsp;{" "}
            <Link className="text-link" href="/marketing-for-tradesmen">
              Marketing for tradesmen, done for you
            </Link>
          </p>
        </div>
      </section>

      <Packages />

      <section aria-labelledby="compare-title">
        <div className="wrap">
          <h2 id="compare-title" data-reveal>
            GritGrow compared with Checkatrade.
          </h2>
          <p className="lead" data-reveal>
            A directory puts you in a list next to your competitors. Your own
            Facebook and Instagram ads put only your business in front of
            homeowners in the areas you choose.
          </p>
          <CompareTable />
          <p className="muted compare__checked">
            Checkatrade prices taken from Checkatrade&apos;s own website on{" "}
            {PRICES_CHECKED}.
          </p>
          <p style={{ marginTop: "1.5rem" }}>
            <Link className="text-link" href="/meta-ads-for-tradespeople">
              Why tailored advertising works harder
            </Link>
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="wrap split">
          <div>
            <h2 data-reveal>Straight talk. Real results.</h2>
            <p className="lead" data-reveal>
              No jargon and nothing hidden. You get a clear plan, honest
              reporting and a reply through the quote form.
            </p>
          </div>
          <div className="stats" data-stagger>
            <div className="stat">
              <div className="stat__n">Plan</div>
              <div className="stat__l">Fixed-scope proposals before any work starts</div>
            </div>
            <div className="stat">
              <div className="stat__n">Track</div>
              <div className="stat__l">Enquiries measured, not vanity clicks</div>
            </div>
            <div className="stat">
              <div className="stat__n">Reply</div>
              <div className="stat__l">We come back within one working day</div>
            </div>
            <div className="stat">
              <div className="stat__n">Secure</div>
              <div className="stat__l">Website security included in our upper packages</div>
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

      <section aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
        <div className="wrap faqs">
          <h2 id="faq-title" data-reveal>
            Questions we hear often.
          </h2>
          <FaqList groups={homeFaqs} />
          <p style={{ marginTop: "2rem" }}>
            <Link className="text-link" href="/meta-ads-for-tradespeople#faq-title">
              See all questions and answers
            </Link>
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Ready for a fuller diary?</h2>
          <p className="lead" data-reveal>
            Tell us about your trade and area. We will come back with a plan
            within a day.
          </p>
          <Link className="btn btn--dark" href={quoteHref} data-reveal>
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
