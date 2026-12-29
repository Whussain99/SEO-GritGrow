import Image from "next/image";
import Link from "next/link";
import { pageMetadata, quoteHref } from "@/lib/site";
// Free photos under the Unsplash License (no attribution required):
// unsplash.com/photos/biRt6RXejuk (before) and unsplash.com/photos/L7EwHkq1B2s (after).
import beforeImg from "@/assets/images/renovation-before.jpg";
import afterImg from "@/assets/images/renovation-after.jpg";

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

const experience = [
  {
    title: "Experienced developers",
    body: "Our team are experienced software developers who build fast, high-quality websites designed to turn visitors into enquiries.",
  },
  {
    title: "Construction background",
    body: "We have worked in the construction industry ourselves, so we understand how tradespeople win work, price jobs and earn trust.",
  },
  {
    title: "Leads where you want to work",
    body: "We target potential customers for you in your preferred regions, anywhere across the United Kingdom.",
  },
  {
    title: "Meta and Google know-how",
    body: "We understand how the Meta and Google algorithms decide who sees what, and use that to put your business in front of the right people.",
  },
  {
    title: "Security built in",
    body: "Our higher packages include security for your website, so it stays protected while you focus on the work.",
  },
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
              We are a marketing agency for tradesmen, run by people who have worked
              in the industry. We combine web design, local search and paid advertising in one team,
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

      <section className="showcase" aria-labelledby="showcase-title">
        <div className="wrap">
          <p className="showcase__kicker" data-reveal>
            Before and after
          </p>
          <h2 id="showcase-title" data-reveal>
            Your work deserves to be shown off. <span>But first, you need the client.</span>
          </h2>
          <p className="lead" data-reveal>
            You turn a gutted room into a finished home. We make sure the right
            people see it, so your next job is already booked.
          </p>
          <figure className="showcase__frame" data-wipe>
            <div className="showcase__layer">
              <Image
                src={beforeImg}
                alt="A room stripped back mid-renovation, with rubble and props"
                fill
                sizes="(min-width: 1360px) 1300px, 100vw"
                placeholder="blur"
              />
            </div>
            <div className="showcase__layer showcase__layer--after">
              <Image
                src={afterImg}
                alt="The finished room: a bright living space with a leather sofa and plants"
                fill
                sizes="(min-width: 1360px) 1300px, 100vw"
                placeholder="blur"
              />
            </div>
            <span className="showcase__divider" aria-hidden="true">
              <span className="showcase__handle">&harr;</span>
            </span>
            <span className="showcase__label showcase__label--before" aria-hidden="true">
              Before
            </span>
            <span className="showcase__label showcase__label--after" aria-hidden="true">
              After
            </span>
            <figcaption className="showcase__caption">
              Keep scrolling to see the job finished.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="exp dark" aria-labelledby="exp-title">
        <div className="wrap">
          <h2 id="exp-title" data-reveal>
            Software skills. Site experience.
          </h2>
          <p className="lead" data-reveal>
            GritGrow brings together experienced software developers and people
            who have worked in the construction industry. We know how a great
            website is built, and how a job gets won.
          </p>
          <div className="exp__grid" data-stagger>
            {experience.map((e, i) => (
              <article className="exp__box" key={e.title}>
                <span className="num">0{i + 1}</span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Let&apos;s talk about your next job.</h2>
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
