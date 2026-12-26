import Link from "next/link";
import { packages } from "@/lib/packages";
import { quoteHref } from "@/lib/site";

/** Packages and prices. Used on the home and Services pages. */
export default function Packages() {
  return (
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
  );
}
