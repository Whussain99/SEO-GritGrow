import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About GritGrow | Marketing Built for Tradespeople",
  description:
    "Meet GritGrow, a UK marketing agency for tradespeople. Straight talk, clear prices and reporting on real enquiries and jobs, not vanity metrics.",
  path: "/about",
  absoluteTitle: true,
});

const values = [
  { title: "Straight talk", body: "Clear prices, clear reporting and no jargon." },
  { title: "Real results", body: "We measure enquiries and jobs, not vanity metrics." },
  { title: "Quality over volume", body: "Fewer clients, looked after properly." },
];

export default function AboutPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <h1>Built by people who know the trade.</h1>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <p className="lead" data-reveal>
              GritGrow exists because good tradespeople deserve a marketing partner
              who understands a job site, not just a dashboard.
            </p>
            <p data-reveal>
              We combine web design, local search and paid advertising in one team,
              so there is no hand-off between agencies and nothing gets lost.
            </p>
            <p data-reveal>
              Every project starts with a conversation about your trade, your area
              and the work you want more of. We only recommend what will pay back.
            </p>
          </div>
          <div className="grid" data-stagger>
            {values.map((v) => (
              <article className="card" key={v.title}>
                <span className="num">Values</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Let&apos;s talk about your next job.</h2>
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
