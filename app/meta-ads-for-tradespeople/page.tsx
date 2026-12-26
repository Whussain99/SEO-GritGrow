import Link from "next/link";
import { getSiteUrl, jsonLdScript, pageMetadata, quoteHref } from "@/lib/site";
import { faqGroups } from "@/lib/faqs";
import CompareTable, { PRICES_CHECKED } from "@/components/CompareTable";
import FaqList from "@/components/FaqList";

const PATH = "/meta-ads-for-tradespeople";

export const metadata = pageMetadata({
  title: "Meta Ads for Tradespeople UK vs Checkatrade",
  description:
    "Facebook and Instagram ads for electricians, roofers, drainage, plumbers and builders. Prices, how they compare with Checkatrade, and common questions answered.",
  path: PATH,
});

const faqs = faqGroups.flatMap((g) => g.items);

const tailored = [
  {
    title: "The enquiry is yours alone",
    body: "Enquiries from your own ads come only to you. On directories and lead sites, the same homeowner can be comparing several tradespeople from the same list.",
  },
  {
    title: "You choose the jobs and the areas",
    body: "Ads can target the exact towns you want to work in and the jobs you want more of, such as rewires rather than small repairs, instead of whatever comes through a category listing.",
  },
  {
    title: "Your work, your brand",
    body: "Ads show your own photos, reviews and name, so people remember your business, not the directory. Every ad builds recognition in your area.",
  },
  {
    title: "Change it month to month",
    body: "New ads every month and budgets that can rise or fall with how busy you are. Checkatrade fixed plan memberships run for 12 months.",
  },
];

export default function MetaAdsComparisonPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: "Meta Ads for tradespeople",
            item: `${siteUrl}${PATH}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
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
            <span aria-current="page">Meta Ads for tradespeople</span>
          </nav>
          <h1 className="compare-title">
            Meta Ads for tradespeople in the UK
          </h1>
          <p className="lead">
            How tailored Facebook and Instagram ads compare with a Checkatrade
            listing, what they cost, and answers to the questions trades ask us
            most.
          </p>
          <p className="muted compare__checked">
            Checkatrade prices taken from Checkatrade&apos;s own website on {PRICES_CHECKED}.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="compare__h2" data-reveal>
            GritGrow compared with Checkatrade
          </h2>
          <p data-reveal>
            Checkatrade is one of the best-known UK trade directories, and a
            common alternative to running your own ads.
          </p>
          <CompareTable />
        </div>
      </section>

      <section className="tailored" aria-labelledby="tailored-title">
        <div className="wrap">
          <h2 id="tailored-title" className="compare__h2" data-reveal>
            Why tailored advertising works harder than a directory listing
          </h2>
          <p className="lead" data-reveal>
            A directory puts you in a list next to your competitors. Tailored
            Facebook and Instagram ads put your business, and only yours, in front
            of homeowners in the areas you choose.
          </p>
          <div className="tailored__grid" data-stagger>
            {tailored.map((t, i) => (
              <article className="card" key={t.title}>
                <span className="num">0{i + 1}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </article>
            ))}
          </div>
          <p className="muted" data-reveal style={{ marginTop: "1.5rem" }}>
            Directories still bring reviews and trust, so many trades use both:
            a directory profile for credibility, and their own ads for a steady
            flow of enquiries.
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="wrap split">
          <div>
            <h2 data-reveal>What GritGrow includes.</h2>
            <p className="lead" data-reveal>
              Every GritGrow Meta Ads package includes two new Facebook and
              Instagram ads each month, a dedicated enquiry form and a monthly
              report on enquiries and results.
            </p>
            <p data-reveal>
              <Link className="text-link" href="/services#packages">
                See all packages and prices
              </Link>
            </p>
          </div>
          <ul className="compare__facts" data-stagger>
            <li>
              <strong>Leads</strong>
              <span>£350/month + £200 setup. Ads, enquiry form and monthly report.</span>
            </li>
            <li>
              <strong>Leads + Website</strong>
              <span>
                £449/month + £600 website + £200 setup. Adds a website of up to five
                pages, with hosting, security, backups and 30 minutes of edits a month.
              </span>
            </li>
            <li>
              <strong>Growth</strong>
              <span>
                £795/month + £600 website + £200 setup. Adds eight hours of local SEO
                every month.
              </span>
            </li>
            <li>
              <strong>Website only</strong>
              <span>£750 one-off for up to five pages. Website care £99/month.</span>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-title">
        <div className="wrap faqs">
          <h2 id="faq-title" data-reveal>
            Questions we hear often
          </h2>
          <p className="lead" data-reveal>
            Quick answers for electricians, roofers, drainage engineers,
            plumbers, builders and other trades.
          </p>
          <FaqList groups={faqGroups} />
          <p style={{ marginTop: "2rem" }}>
            Read more about <Link className="text-link" href="/services">our services</Link>,{" "}
            <Link className="text-link" href="/about">who we are</Link>, or{" "}
            <Link className="text-link" href={quoteHref}>ask for a free quote</Link>.
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Want leads from Facebook and Instagram?</h2>
          <p className="lead" data-reveal>
            Tell us your trade and the areas you want to work in. We will come
            back within one working day.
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
