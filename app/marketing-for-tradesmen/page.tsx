import ServiceDetail from "@/components/ServiceDetail";
import { pageMetadata } from "@/lib/site";

const PATH = "/marketing-for-tradesmen";
const description =
  "Marketing for tradesmen, done for you. Websites, local SEO and Meta Ads from one UK team, with packages from £350 a month. Get a free quote.";

export const metadata = pageMetadata({
  title: "Marketing for Tradesmen, Done for You",
  description,
  path: PATH,
});

const trades = [
  {
    title: "Electricians and plumbers",
    body: "More of the planned work you want, such as rewires, EV chargers, boilers and bathrooms.",
  },
  {
    title: "Roofers and drainage",
    body: "Enquiries for repairs, replacements and surveys from the areas you cover.",
  },
  {
    title: "Builders and landscapers",
    body: "Your finished projects in front of homeowners planning their next one.",
  },
  {
    title: "Kitchen and bathroom fitters",
    body: "Your best work on show to people nearby who are ready to renovate.",
  },
];

export default function MarketingForTradesmenPage() {
  return (
    <ServiceDetail
      path={PATH}
      name="Marketing for tradesmen"
      heading="Marketing for tradesmen, done for you"
      lead="You are good at your trade. We are good at getting it seen. GritGrow handles your website, your Google rankings and your adverts, so you can stay on the tools."
      description={description}
      includes={{
        heading: "What we take off your hands",
        items: [
          {
            title: "Your website",
            body: "A fast, professional site that shows your work and brings in quote requests.",
          },
          {
            title: "Your Google rankings",
            body: "Local SEO that helps nearby customers find you when they search for your trade.",
          },
          {
            title: "Your adverts",
            body: "Facebook and Instagram ads created and managed for you, with two new ones every month.",
          },
          {
            title: "Your reporting",
            body: "A plain monthly report on the enquiries coming in. No jargon and nothing hidden.",
          },
        ],
      }}
      process={{
        heading: "Getting started is simple",
        items: [
          {
            title: "Tell us about your work",
            body: "A free 15-minute call about your trade, your area and the jobs you want more of.",
          },
          {
            title: "Get a fixed price",
            body: "We recommend a package and put the scope and cost in writing.",
          },
          {
            title: "We do the marketing",
            body: "You answer the enquiries and quote the jobs. We look after the rest.",
          },
        ],
      }}
      price={{
        heading: "Clear monthly prices.",
        lead: "Packages start at £350 a month, plus a £200 one-off setup.",
        body: "Add a website, website care and local SEO as you grow. Your advertising budget is agreed with you before anything goes live.",
      }}
      faqs={[
        {
          q: "What does a marketing agency for tradesmen do?",
          a: "We plan and run your marketing for you: your website, your local Google rankings and your adverts. You get the enquiries, and we report on the results every month.",
        },
        {
          q: "How much does marketing for tradesmen cost?",
          a: "Our packages start at £350 a month plus a £200 one-off setup. The right package depends on whether you also need a website or local SEO. All our prices are on the services page.",
        },
        {
          q: "Do you work with my trade?",
          a: "Very likely. We work with electricians, plumbers, roofers, builders, landscapers, drainage engineers, kitchen and bathroom fitters and other trades. If you are not sure, send us a quick enquiry.",
        },
        {
          q: "Which areas do you cover?",
          a: "The whole of the UK. Your marketing is aimed at the towns and regions where you want to work.",
        },
        {
          q: "Why choose an agency built for the trades?",
          a: "We have worked in the construction industry ourselves, so we understand how tradesmen win work, price jobs and earn trust. You will not have to explain your trade to us.",
        },
      ]}
      related={[
        { href: "/website-design-for-tradesmen", label: "Website design for tradesmen" },
        { href: "/seo-for-tradesmen", label: "SEO for tradesmen" },
        { href: "/meta-ads-for-tradespeople", label: "Meta Ads compared with Checkatrade" },
      ]}
      cta="Ready to hand over your marketing?"
    >
      <section className="tailored" aria-labelledby="trades-title">
        <div className="wrap">
          <h2 id="trades-title" className="compare__h2" data-reveal>
            Marketing for your trade
          </h2>
          <div className="tailored__grid" data-stagger>
            {trades.map((t) => (
              <article className="card" key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
