import Link from "next/link";
import { getSiteUrl, jsonLdScript, pageMetadata, quoteHref } from "@/lib/site";

const PATH = "/meta-ads-for-tradespeople";
const CHECKED = "26 December 2026";

export const metadata = pageMetadata({
  title: "Meta Ads for Tradespeople UK vs Checkatrade",
  description:
    "Facebook and Instagram ads for electricians, roofers, drainage, plumbers and builders. Prices, how they compare with Checkatrade, and common questions answered.",
  path: PATH,
});

type Row = {
  name: string;
  href: string;
  fit: string;
  focus: string;
  price: React.ReactNode;
  confirm: string;
};

// Checkatrade figures are taken from its own pricing page, checked on CHECKED.
const rows: Row[] = [
  {
    name: "GritGrow",
    href: "/services#packages",
    fit: "Trades wanting Facebook and Instagram leads, with a website and local SEO available in the same package",
    focus: "Two new Facebook and Instagram ads every month, a dedicated enquiry form and a monthly report",
    price: (
      <>
        Three monthly packages to choose from, starting at £350/month.{" "}
        <Link className="text-link" href={quoteHref}>
          Get a quote
        </Link>
      </>
    ),
    confirm: "Agree your monthly ad budget and target areas on the call",
  },
  {
    name: "Checkatrade",
    href: "https://join.checkatrade.com/pricing",
    fit: "Trades wanting a vetted directory listing and reviews",
    focus: "Directory profile, with search placement credit and profile insights on the Growth plan",
    price: "Free £0/month, Approved £30/month, Growth from £59/month",
    confirm: "Fixed plan memberships are for 12 months",
  },
];

type Faq = { q: string; a: string };

// Short, searchable questions, grouped by trade.
const faqGroups: { trade: string; items: Faq[] }[] = [
  {
    trade: "Electricians",
    items: [
      {
        q: "Do Facebook ads work for electricians?",
        a: "Yes, for planned work such as rewires, consumer unit upgrades, EV charger installs and solar or battery systems. Emergency call-outs are usually searched for on Google, so they suit search ads better than Facebook.",
      },
      {
        q: "Should emergency call-outs and planned work use the same campaign?",
        a: "No. Someone with no power wants a number to call now, while someone planning a rewire wants to compare and book a visit. Separate campaigns let each one have its own message, budget and enquiry form.",
      },
      {
        q: "Should electricians show NICEIC or NAPIT registration in ads?",
        a: "If you are registered with a competent person scheme, show it. It is one of the first things homeowners look for. Only show logos and registrations you actually hold.",
      },
    ],
  },
  {
    trade: "Roofers",
    items: [
      {
        q: "When should roofers advertise?",
        a: "Before the weather turns. Advertising roof inspections and repairs in late summer and autumn reaches homeowners before winter leaks, and replacement roofs are often planned in spring for summer work.",
      },
      {
        q: "Can roofers run ads after a storm?",
        a: "Yes. A storm damage ad can be live in your areas within a day. Keep it honest: offer inspections and repairs, and avoid pressure or scare tactics.",
      },
      {
        q: "Is a purchased roofing lead the same as running your own ads?",
        a: "No. A bought lead may be sold to several roofers at once. Enquiries from your own ads come only to you, and the ads build recognition of your business in your area.",
      },
    ],
  },
  {
    trade: "Drainage",
    items: [
      {
        q: "Are Facebook ads right for emergency blocked drains?",
        a: "Usually not on their own. Urgent blockages are searched for on Google. Facebook and Instagram work better for planned work such as CCTV drain surveys, drain relining and regular maintenance.",
      },
      {
        q: "Should drainage companies target homeowners and businesses separately?",
        a: "Yes. Homeowners and commercial customers such as restaurants, landlords and property managers need different messages, so separate ads and audiences work better.",
      },
    ],
  },
  {
    trade: "Plumbers and heating engineers",
    items: [
      {
        q: "Should boiler installs and plumbing repairs be advertised separately?",
        a: "Yes. A new boiler is a planned, higher-value job people research, while a leak needs a quick fix. Separate campaigns stop one budget being used up by the other.",
      },
      {
        q: "Should heating engineers mention Gas Safe registration in ads?",
        a: "Yes. Only Gas Safe registered engineers can legally work on gas appliances, so showing your registration builds trust straight away.",
      },
    ],
  },
  {
    trade: "Builders",
    items: [
      {
        q: "Do Facebook ads work for extensions and loft conversions?",
        a: "Yes. These are planned, high-value and visual projects, which suit Facebook and Instagram well. Expect a longer gap between enquiry and start date than for smaller jobs.",
      },
      {
        q: "How do builders stop time-wasting enquiries?",
        a: "Ask a few questions on the enquiry form, such as the type of project, rough budget, timeframe and postcode. Fewer people enquire, but more of them are ready to go ahead.",
      },
    ],
  },
  {
    trade: "Kitchen and bathroom fitters",
    items: [
      {
        q: "Should fit-only and supply-and-fit use the same campaign?",
        a: "No. They attract different customers with different budgets. Separate campaigns let you show the right price expectations and work examples to each.",
      },
      {
        q: "What should a kitchen or bathroom ad show?",
        a: "Your own finished work, ideally before and after photos or a short video of a real job in your area, with a clear next step such as booking a free survey.",
      },
    ],
  },
  {
    trade: "Landscapers and gardeners",
    items: [
      {
        q: "When should landscapers start advertising?",
        a: "In late winter. Many homeowners plan garden projects early in the year for summer, so advertising before spring helps fill your diary before the busy season.",
      },
    ],
  },
  {
    trade: "Any trade",
    items: [
      {
        q: "How much do Meta Ads cost for a tradesperson in the UK?",
        a: "There are two parts: the management fee and the ad budget paid to Meta to show your ads. GritGrow's Leads package is £350 a month plus a £200 one-off setup, and your ad budget is agreed on a free call based on your trade and areas.",
      },
      {
        q: "Can an agency guarantee a cost per lead?",
        a: "No. Meta Ads work like an auction, so the cost of each enquiry depends on your area, trade, season and competition. Be wary of anyone who guarantees a fixed cost per lead or number of jobs.",
      },
      {
        q: "Can I choose exactly which areas my ads show in?",
        a: "Yes. Meta Ads can be limited to the towns and cities you cover or to a set distance around a location, so you only pay to reach people you can work for.",
      },
      {
        q: "Who should own the advertising account?",
        a: "You should. Keep your Facebook Page, Meta Business account and ad account in your own name and give your agency partner access, so your ads and data stay with you if you ever change provider.",
      },
      {
        q: "Does ad management include answering enquiries and booking visits?",
        a: "Usually not. Most providers deliver enquiries to you by form, email or phone, and you call back and book the visit. The faster you reply, the more enquiries turn into jobs.",
      },
      {
        q: "What should I check before choosing a provider?",
        a: "Ask whether ad spend is included or extra, how many new ads you get each month, whether Instagram is covered, if there is a setup fee or minimum term, whether prices include VAT, and how enquiries are tracked and reported.",
      },
    ],
  },
];

const faqs: Faq[] = faqGroups.flatMap((g) => g.items);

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

function CompareTable({ rows, caption, start = 1 }: { rows: Row[]; caption: string; start?: number }) {
  return (
    <div className="compare__wrap">
      <table className="compare">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Provider</th>
            <th scope="col">Potential fit</th>
            <th scope="col">Published focus</th>
            <th scope="col">Published price</th>
            <th scope="col">Confirm before choosing</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const external = r.href.startsWith("http");
            return (
              <tr key={r.name} className={r.name === "GritGrow" ? "is-us" : undefined}>
                <th scope="row" data-label="Provider">
                  <span className="compare__rank">{start + i}.</span>{" "}
                  {external ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.name}
                    </a>
                  ) : (
                    <Link href={r.href}>{r.name}</Link>
                  )}
                </th>
                <td data-label="Potential fit">{r.fit}</td>
                <td data-label="Published focus">{r.focus}</td>
                <td data-label="Published price">{r.price}</td>
                <td data-label="Confirm before choosing">{r.confirm}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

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
            Checkatrade prices taken from Checkatrade&apos;s own website on {CHECKED}.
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
          <CompareTable rows={rows} caption="GritGrow Meta Ads compared with Checkatrade" />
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
          {faqGroups.map((g) => (
            <div className="faqs__group" key={g.trade}>
              <h3>{g.trade}</h3>
              {g.items.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          ))}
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
