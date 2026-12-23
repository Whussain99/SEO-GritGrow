import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from GritGrow: websites, search and ads for tradespeople.",
};

const projects = [
  { title: "Electrician, South East", body: "Website and Google Business rebuild" },
  { title: "Roofing firm, Midlands", body: "Local SEO and paid search" },
  { title: "Plumbing team, North West", body: "Job video and social content" },
  { title: "Landscaping, Scotland", body: "Mobile-first website and ads" },
];

export default function WorkPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <h1>Proof in the field.</h1>
          <p className="lead">
            Placeholder case studies. Swap in real project photos, results and
            client quotes before launch.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap grid grid--2" data-stagger>
          {projects.map((p) => (
            <Link className="work-item" href="/contact" key={p.title}>
              <div className="work-item__media" aria-hidden="true" />
              <div className="work-item__caption">
                <strong>{p.title}</strong>
                <span>
                  {p.body} <em className="placeholder-note">[replace]</em>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Want your work here next?</h2>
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
