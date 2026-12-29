import Link from "next/link";
import { getSiteUrl, jsonLdScript, pageMetadata, quoteHref } from "@/lib/site";
import FaqList from "@/components/FaqList";

const PATH = "/marketing-for-tradesmen";

export const metadata = pageMetadata({
  title: "Marketing for Tradesmen: A Practical UK Guide",
  description:
    "How to market a trade business in the UK: what to set up first, which channels suit your trade, how to set a budget and how to tell what is working.",
  path: PATH,
});

const steps = [
  {
    title: "Set up your Google Business Profile",
    body: "It is free, and it is what puts you on the map when someone nearby searches for your trade. Choose the right main category, list the areas you cover, add your opening hours and upload photos of real jobs.",
  },
  {
    title: "Ask every happy customer for a review",
    body: "Send the review link the day you finish, while the job is fresh. Reply to every review, good or bad. A steady trickle of recent reviews looks better than a burst from two years ago.",
  },
  {
    title: "Get a website that takes enquiries",
    body: "One clear page for each main service, the towns you cover, photos of your work, your registrations and a short quote form. It has to load quickly and work well on a phone.",
  },
  {
    title: "Pay for adverts once the basics are ready",
    body: "Adverts send people to your profile and website, so fix those first. Then start with one service and one area, and only add more once enquiries are turning into jobs.",
  },
];

const channels = [
  {
    name: "Google Business Profile",
    best: "Local searches, including urgent jobs",
    speed: "Weeks, and builds with reviews",
    cost: "Free, plus your time",
  },
  {
    name: "Website and local SEO",
    best: "Being found for your trade and town without paying per click",
    speed: "Usually months rather than weeks",
    cost: "Website build, then monthly work",
  },
  {
    name: "Facebook and Instagram ads",
    best: "Planned, visual jobs: kitchens, extensions, driveways, gardens",
    speed: "Can bring enquiries soon after launch",
    cost: "Ad budget, plus management if you use an agency",
  },
  {
    name: "Google Ads",
    best: "People searching for a tradesman right now",
    speed: "Can bring enquiries soon after launch",
    cost: "You pay for each click",
  },
  {
    name: "Trade directories",
    best: "Reviews and trust from a known name",
    speed: "Once your profile is approved",
    cost: "Membership or a fee per lead",
  },
  {
    name: "Word of mouth",
    best: "Repeat work and referrals",
    speed: "Steady, but hard to control",
    cost: "Free",
  },
];

const byTrade = [
  {
    title: "Electricians and plumbers",
    body: "Split urgent work from planned work. Google suits the emergency call-out. Facebook and Instagram suit rewires, EV chargers, new boilers and bathrooms.",
  },
  {
    title: "Roofers and drainage",
    body: "Demand moves with the weather, so have your profile and reviews in good shape before autumn. Offer inspections and surveys, not only repairs.",
  },
  {
    title: "Builders and landscapers",
    body: "Customers take their time over big projects. Show finished work from start to end, explain how you price, and follow up every quote.",
  },
  {
    title: "Kitchen and bathroom fitters",
    body: "Before and after photos do most of the selling. Say clearly whether you fit only, or supply and fit, so you get the right enquiries.",
  },
];

const questions = [
  {
    q: "What is the best marketing for tradesmen?",
    a: "Start with a complete Google Business Profile, recent reviews and a website with a quote form. Then add adverts that match the work: Google for urgent jobs, Facebook and Instagram for planned and visual ones.",
  },
  {
    q: "How much should a tradesman spend on marketing?",
    a: "Work back from the job. Decide what you can afford to pay to win one job, estimate how many enquiries it takes to win it, and set a budget you could run for a few months. Then adjust it using your own numbers.",
  },
  {
    q: "Can I do my own marketing?",
    a: "Yes. Your Google Business Profile, reviews and job photos are all worth doing yourself. Many tradesmen bring in help for the website, SEO and adverts, because those take regular time to do well.",
  },
  {
    q: "What does a marketing agency for tradesmen do?",
    a: "It plans and runs the marketing for you: building the website, improving your local Google rankings, creating and managing adverts, and reporting on the enquiries they bring in. You still answer the enquiries and quote the work.",
  },
  {
    q: "How do I know if my marketing is working?",
    a: "Ask every caller how they found you, and write it down. Each month, compare what you spent on each channel with the enquiries, quotes and jobs it brought in. Judge it on jobs won, not likes or clicks.",
  },
];

export default function MarketingForTradesmenPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Marketing for tradesmen",
        item: `${siteUrl}${PATH}`,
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
            <span aria-current="page">Marketing for tradesmen</span>
          </nav>
          <h1 className="compare-title">Marketing for tradesmen: what to do first</h1>
          <p className="lead">
            You do not need to be everywhere. You need to be easy to find, easy
            to trust and easy to contact. Here is the order we would do it in,
            whatever your trade.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="compare__h2" data-reveal>
            Four steps, in order
          </h2>
          <div className="steps" data-stagger>
            {steps.map((s) => (
              <div className="step" key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="compare__h2" data-reveal>
            Which marketing suits which job
          </h2>
          <div className="compare__wrap">
            <table className="compare">
              <caption>Marketing channels for tradesmen compared</caption>
              <thead>
                <tr>
                  <th scope="col">Channel</th>
                  <th scope="col">Best for</th>
                  <th scope="col">How soon it works</th>
                  <th scope="col">What you pay for</th>
                </tr>
              </thead>
              <tbody>
                {channels.map((c) => (
                  <tr key={c.name}>
                    <th scope="row">{c.name}</th>
                    <td data-label="Best for">{c.best}</td>
                    <td data-label="How soon it works">{c.speed}</td>
                    <td data-label="What you pay for">{c.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            More detail on{" "}
            <Link className="text-link" href="/website-design-for-tradesmen">
              website design
            </Link>{" "}
            and{" "}
            <Link className="text-link" href="/seo-for-tradesmen">
              SEO for tradesmen
            </Link>
            . Weighing up adverts against a directory? See{" "}
            <Link className="text-link" href="/meta-ads-for-tradespeople">
              Meta Ads compared with Checkatrade
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="tailored" aria-labelledby="trade-title">
        <div className="wrap">
          <h2 id="trade-title" className="compare__h2" data-reveal>
            Marketing advice by trade
          </h2>
          <div className="tailored__grid" data-stagger>
            {byTrade.map((t) => (
              <article className="card" key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap split">
          <h2 data-reveal>Set a budget from the job back.</h2>
          <div>
            <p className="lead" data-reveal>
              Suppose a typical job leaves you £1,000 after materials and labour,
              and you are happy to spend £150 of that to win it.
            </p>
            <p data-reveal>
              If you win one in every five quotes, you can afford up to £30 for
              each enquiry. These figures are only an example, so use your own.
              Once you know your number, it is easy to see which adverts to keep
              and which to stop.
            </p>
            <p data-reveal>
              <Link className="text-link" href="/services#packages">
                See our packages and prices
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
          <FaqList groups={[{ trade: "Marketing for tradesmen", items: questions }]} />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>Rather have it done for you?</h2>
          <p className="lead" data-reveal>
            GritGrow is a marketing agency for tradesmen across the UK. Tell us
            your trade and area and we will reply within one working day.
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
