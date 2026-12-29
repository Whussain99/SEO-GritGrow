import Link from "next/link";
import FaqList from "@/components/FaqList";
import type { Faq } from "@/lib/faqs";
import { getSiteUrl, jsonLdScript, quoteHref } from "@/lib/site";

type Item = { title: string; body: string };

export type ServiceDetailProps = {
  path: string;
  /** Service name, used for the breadcrumb and structured data. */
  name: string;
  heading: string;
  lead: string;
  description: string;
  includes: { heading: string; items: Item[] };
  process: { heading: string; items: Item[] };
  price: { heading: string; lead: string; body: string };
  faqs: Faq[];
  related: { href: string; label: string }[];
  cta: string;
  /** Optional extra section, shown after what is included. */
  children?: React.ReactNode;
};

/** Layout shared by the pages about a single service. */
export default function ServiceDetail(p: ServiceDetailProps) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${p.path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
      {
        "@type": "Service",
        name: p.name,
        description: p.description,
        url,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        audience: { "@type": "Audience", audienceType: "Tradesmen and tradespeople" },
      },
    ],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/services">Services</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{p.name}</span>
          </nav>
          <h1 className="compare-title">{p.heading}</h1>
          <p className="lead">{p.lead}</p>
          <p style={{ marginTop: "2rem" }}>
            <Link className="btn" href={quoteHref}>
              Get a free quote{" "}
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </p>
        </div>
      </section>

      <section className="tailored">
        <div className="wrap">
          <h2 className="compare__h2" data-reveal>
            {p.includes.heading}
          </h2>
          <div className="tailored__grid" data-stagger>
            {p.includes.items.map((x) => (
              <article className="card" key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {p.children}

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="compare__h2" data-reveal>
            {p.process.heading}
          </h2>
          <div className="steps" data-stagger>
            {p.process.items.map((x) => (
              <div className="step" key={x.title}>
                <div>
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap split">
          <h2 data-reveal>{p.price.heading}</h2>
          <div>
            <p className="lead" data-reveal>
              {p.price.lead}
            </p>
            <p data-reveal>{p.price.body}</p>
            <p data-reveal>
              <Link className="text-link" href="/services#packages">
                Compare all packages
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title">
        <div className="wrap faqs">
          <h2 id="faq-title" data-reveal>
            Common questions
          </h2>
          <FaqList groups={[{ trade: p.name, items: p.faqs }]} />
          <h3 style={{ marginTop: "2.5rem" }}>Read next</h3>
          <ul>
            {p.related.map((r) => (
              <li key={r.href} style={{ marginBottom: ".6rem" }}>
                <Link className="text-link" href={r.href}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>{p.cta}</h2>
          <p className="lead" data-reveal>
            Tell us your trade and the areas you cover. We reply within one
            working day.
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
