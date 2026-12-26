import Link from "next/link";
import { getSiteUrl, jsonLdScript, pageMetadata, quoteHref } from "@/lib/site";

const PATH = "/meta-ads-agencies-for-tradespeople";
const CHECKED = "26 December 2026";

export const metadata = pageMetadata({
  title: "Meta Ads Agencies for Trades UK: Prices Compared",
  description:
    "Compare UK Facebook and Instagram ad providers for trades: published prices, setup fees, minimum terms and what is included, plus Checkatrade and doing it yourself.",
  path: PATH,
});

type Row = {
  name: string;
  href: string;
  fit: string;
  focus: string;
  price: string;
  confirm: string;
};

// Every figure below is taken from the provider's own page, checked on CHECKED.
const agencies: Row[] = [
  {
    name: "GritGrow",
    href: "/services#packages",
    fit: "Trades wanting Facebook and Instagram leads, with a website and local SEO available in the same package",
    focus: "Two new Facebook and Instagram ads every month, a dedicated enquiry form and a monthly report",
    price: "£350/month + £200 setup. With a five-page website and website care: £449/month + £600 website + £200 setup",
    confirm: "Agree your monthly ad budget and target areas on the call",
  },
  {
    name: "TradesGrow",
    href: "https://www.tradesgrow.co.uk/services/facebook-ads",
    fit: "Trades wanting low-cost Facebook lead form ads",
    focus: "Facebook lead form ads for 21 listed trades, with lead and cost-per-lead reporting",
    price: "£99 or £130/month + £250 setup. Ad spend extra, paid to Facebook",
    confirm: "Instagram coverage and how many new ads are included are not stated",
  },
  {
    name: "Social Growth Systems",
    href: "https://socialgrowthsystems.co.uk/facebook-instagram-ads-for-trades/",
    fit: "Established trades selling planned projects such as extensions, renovations and landscaping",
    focus: "One managed Facebook and Instagram campaign with monthly reporting on spend and outcomes",
    price: "£449/month per campaign + £249 setup. Ad spend extra",
    confirm: "Three-month minimum. Lead follow-up, photography and website work are excluded",
  },
  {
    name: "Bee Viral",
    href: "https://www.beeviral.co.uk/blog/do-facebook-ads-work-for-trades-plumbers-electricians-builders",
    fit: "Plumbers, electricians, builders, roofers and heating engineers doing planned work",
    focus: "Facebook ads with in-advert lead forms",
    price: "£300/month fixed. Suggested ad spend £300 to £600/month, paid to Meta",
    confirm: "Setup fee and minimum term are not published",
  },
  {
    name: "Scalepoint",
    href: "https://www.scalepointdigital.co.uk/meta-ads",
    fit: "Service businesses with visual work to show",
    focus: "Facebook and Instagram lead ads, retargeting, ad creative, Meta pixel and Conversions API",
    price: "£395/month + ad spend at cost. £500/month minimum ad budget recommended",
    confirm: "Not trade-specific. Month-to-month with 14 days' notice",
  },
  {
    name: "iSEO Agency",
    href: "https://www.iseoagency.co.uk/facebook-ads-agency",
    fit: "Local service businesses wanting a lower monthly fee",
    focus: "Facebook and Instagram ads with lead forms and a monthly cost-per-lead report",
    price: "£299/month + VAT. Ad spend paid to Meta separately",
    confirm: "Not trade-specific. 30 days' notice to cancel",
  },
  {
    name: "One PPC",
    href: "https://oneppcagency.co.uk/facebook-ads-management/pricing/",
    fit: "Businesses wanting tiered plans and a live reporting dashboard",
    focus: "Facebook and Instagram lead ads, monthly report and review call, Looker Studio dashboard",
    price: "From £360/month + VAT. Ad spend extra",
    confirm: "Image and video production is an optional extra. 30-day rolling",
  },
];

const alternatives: Row[] = [
  {
    name: "Checkatrade",
    href: "https://join.checkatrade.com/pricing",
    fit: "Trades wanting a vetted directory listing and reviews",
    focus: "Directory profile, with search placement credit and profile insights on the Growth plan",
    price: "Free £0/month, Approved £30/month, Growth from £59/month",
    confirm: "Fixed plan memberships are for 12 months",
  },
  {
    name: "Rated People",
    href: "https://www.ratedpeople.com/help/tradesperson",
    fit: "Trades wanting to unlock individual job leads",
    focus: "Now part of Checkatrade Group. Pay to unlock leads, or a fixed lead plan",
    price: "Not published. Pricing is discussed based on your trade and area",
    confirm: "The fixed lead plan runs on a 12-month term",
  },
  {
    name: "Running Meta Ads yourself",
    href: "https://www.facebook.com/business/ads",
    fit: "Trades with time to learn Meta Ads Manager",
    focus: "You create the ads, targeting, lead forms and tracking yourself",
    price: "Your ad spend only, plus your own time",
    confirm: "Budget time for creating new ads and checking results each week",
  },
];

const faqs = [
  {
    q: "How much do Meta Ads cost for a tradesperson in the UK?",
    a: "There are two costs: the management fee and the ad spend paid to Meta. In this comparison, published monthly management fees run from £99 to £449 a month, most with a one-off setup fee. Providers that publish a suggested ad budget recommend £300 to £600 a month as a starting point.",
  },
  {
    q: "Do Facebook and Instagram ads work for trades?",
    a: "Several providers in this list say Meta Ads suit planned jobs, such as extensions, renovations, fitted interiors and landscaping, better than emergency call-outs. People scrolling Facebook are rarely searching for an urgent repair, but they do respond to good before-and-after work in their area.",
  },
  {
    q: "What is the difference between Meta Ads and lead websites?",
    a: "Enquiries from your own ads come only to you. Lead websites and directories charge a membership or a fee per lead, and the same job may be offered to other tradespeople too. Directories also bring reviews and trust, so many trades use both.",
  },
  {
    q: "What should I check before choosing a provider?",
    a: "Ask whether ad spend is included or extra, how many new ads you get each month, whether Instagram is covered, if there is a setup fee or minimum term, whether prices include VAT, and how enquiries are tracked and reported.",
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
            name: "Meta Ads agencies for tradespeople",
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
            <span aria-current="page">Meta Ads agencies</span>
          </nav>
          <h1 className="compare-title">
            Meta Ads agencies and lead options for tradespeople in the UK
          </h1>
          <p className="lead">
            Compare Facebook and Instagram ad providers for trades: what each one
            focuses on, what it charges and what to check before you sign up.
          </p>
          <p className="muted compare__checked">
            Prices and terms taken from each provider&apos;s own website on {CHECKED}.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="compare__h2" data-reveal>
            {agencies.length} Meta Ads providers for trades
          </h2>
          <p data-reveal>
            Compare campaign scope, price and responsibilities. Ad spend is the
            money paid to Meta to show your ads, and is separate from the
            management fee unless a provider says otherwise.
          </p>
          <CompareTable rows={agencies} caption="Meta Ads providers for tradespeople in the UK" />

          <h2 className="compare__h2" data-reveal>
            Other ways to get trade leads
          </h2>
          <p data-reveal>
            Directories, lead websites and running ads yourself, for comparison.
          </p>
          <CompareTable
            rows={alternatives}
            caption="Directories, lead websites and doing it yourself"
            start={agencies.length + 1}
          />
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
        <div className="wrap legal">
          <h2 id="faq-title" data-reveal>
            Questions trades ask
          </h2>
          {faqs.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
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
