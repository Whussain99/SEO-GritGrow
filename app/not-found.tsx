import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Page not found",
  description: "That page is not on the GritGrow website.",
  path: "/404",
});

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <p className="hero__scroll">404</p>
          <h1>This page is not here.</h1>
          <p className="lead">
            The link may be old, or the page may have moved. Head back to the
            homepage or send a quote request.
          </p>
          <div className="hero__ctas">
            <Link className="btn" href="/">
              Back to home{" "}
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
            <Link className="text-link" href="/contact">
              Get a free quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
