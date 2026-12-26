import Link from "next/link";
import { pageMetadata, quoteHref } from "@/lib/site";
import { packages } from "@/lib/packages";

export const metadata = pageMetadata({
  title: "Websites, Local SEO & Meta Ads for Trades",
  description:
    "Websites, local SEO, Google Business Profile and Meta Ads for plumbers, electricians, roofers and other trades. Fixed scopes and clear pricing.",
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
    title: "Meta Ads",
    body: "Facebook and Instagram ads aimed at people in your area who are ready to book. We create two new ads for you every month, and every enquiry is tracked so you know what each pound returns.",
    tag: "2 ads a month + ad spend",
    more: { href: "/meta-ads-agencies-for-tradespeople", label: "Compare Meta Ads providers and prices" },
  },
] as { title: string; body: string; tag: string; more?: { href: string; label: string } }[];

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
          <h1>Three ways to fill your diary.</h1>
          <p className="lead">
            Pick one service or combine them. Every project starts with a fixed
            scope and a clear price.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap grid grid--3" data-stagger>
          {services.map((s, i) => (
            <article className="card" key={s.title}>
              <span className="num">0{i + 1}</span>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              {s.more && (
                <p>
                  <Link className="text-link" href={s.more.href}>
                    {s.more.label}
                  </Link>
                </p>
              )}
              <Link
                className="tag tag--link"
                href={quoteHref}
                aria-label={`${s.tag}: get a quote for ${s.title}`}
              >
                {s.tag}{" "}
                <span aria-hidden="true">&rarr;</span>
              </Link>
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
            <Link className="btn btn--dark" href={quoteHref}>
              Book your free call{" "}
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </p>
        </div>
      </section>

      <section className="dark packages" id="packages" aria-labelledby="packages-title">
        <div className="wrap">
          <h2 id="packages-title" data-reveal>
            Packages and prices.
          </h2>
          <p className="lead" data-reveal>
            Clear monthly prices with no surprises. Pick the package that fits
            where your business is today, and move up when you are ready.
          </p>
          <div className="packages__grid" data-stagger>
            {packages.map((p) => (
              <article
                className={`package${p.featured ? " package--featured" : ""}`}
                key={p.name}
                aria-labelledby={`pkg-${p.name.replace(/\W+/g, "-").toLowerCase()}`}
              >
                {p.featured && <span className="package__flag">Recommended</span>}
                <h3 id={`pkg-${p.name.replace(/\W+/g, "-").toLowerCase()}`}>{p.name}</h3>
                <p className="package__summary">{p.summary}</p>
                <p className="package__price">
                  <strong>{p.price}</strong> <span>{p.period}</span>
                </p>
                {p.extras.length > 0 && (
                  <ul className="package__extras">
                    {p.extras.map((x) => (
                      <li key={x}>+ {x}</li>
                    ))}
                  </ul>
                )}
                <ul className="package__features">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className={`package__care${p.care.included ? " is-included" : ""}`}>
                  {p.care.text}
                </p>
                <Link
                  className={`btn${p.featured ? "" : " btn--ghost"}`}
                  href={quoteHref}
                  aria-label={`Get started with ${p.name}`}
                >
                  Get started{" "}
                  <span className="arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </article>
            ))}
          </div>
          <p className="packages__note" data-reveal>
            Not sure which package fits? Tell us about your trade and area and we
            will recommend one.
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Not sure which one you need?</h2>
          <p className="lead" data-reveal>
            Tell us what you do and where. We will recommend the smallest plan
            that works.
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
