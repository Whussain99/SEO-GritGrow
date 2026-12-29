import ServiceDetail from "@/components/ServiceDetail";
import { pageMetadata } from "@/lib/site";

const PATH = "/website-design-for-tradesmen";
const description =
  "Website design for tradesmen, £750 one-off. Fast, mobile-first sites of up to five pages, with a quote form and clear service pages. See what is included.";

export const metadata = pageMetadata({
  title: "Website Design for Tradesmen UK",
  description,
  path: PATH,
});

export default function WebsiteDesignPage() {
  return (
    <ServiceDetail
      path={PATH}
      name="Website design for tradesmen"
      heading="Website design for tradesmen"
      lead="Most customers look you up before they call. We build fast, clear websites that show your work, answer the obvious questions and make it easy to ask for a quote."
      description={description}
      includes={{
        heading: "What a good trade website needs",
        items: [
          {
            title: "A quote form that is easy to find",
            body: "Customers should be able to ask for a price from any page in a minute or two, on a phone, without hunting for it.",
          },
          {
            title: "A page for each main job",
            body: "Rewires and EV chargers are different searches with different questions. Separate pages help customers and Google find the right one.",
          },
          {
            title: "Proof you do good work",
            body: "Real photos of finished jobs, customer reviews, and the registrations you hold, such as Gas Safe or NICEIC.",
          },
          {
            title: "Speed on a phone",
            body: "Many customers will open your site on mobile data. We are software developers, so we build light pages that load quickly.",
          },
        ],
      }}
      process={{
        heading: "How we build it",
        items: [
          {
            title: "A short call",
            body: "We learn your trade, the areas you cover and the jobs you want more of.",
          },
          {
            title: "A fixed plan and price",
            body: "You get the pages, scope and cost in writing before any work starts.",
          },
          {
            title: "Build and test",
            body: "We write and build the pages, using your photos, and test them on phones and computers.",
          },
          {
            title: "Launch and look after",
            body: "We put the site live with enquiries tracked. Website care covers hosting, security, backups and small edits.",
          },
        ],
      }}
      price={{
        heading: "What it costs.",
        lead: "A website of up to five pages is £750 as a one-off, or £600 when you take it with a monthly advertising package.",
        body: "Website care is £99 a month with a one-off website, and is included in our Leads + Website and Growth packages.",
      }}
      faqs={[
        {
          q: "Do tradesmen still need a website if they have Facebook?",
          a: "Yes, it helps. A Facebook page is good for showing recent work, but it rarely ranks for searches like \"electrician in Leeds\". A website gives Google pages to rank and gives customers one place to check your services and ask for a quote.",
        },
        {
          q: "How many pages does a trade website need?",
          a: "Often five or fewer to start: a home page, your main services, an about page and a contact page. Add pages when you have something useful to say about another service or area.",
        },
        {
          q: "What do I need to provide?",
          a: "Photos of your own work, a list of your services and areas, and details of your registrations and insurance. Phone photos are fine if they are sharp and well lit.",
        },
        {
          q: "Will a new website get me to the top of Google?",
          a: "Not by itself, and nobody can guarantee a position. A well-built site makes it possible to rank. Reviews, a complete Google Business Profile and useful pages do the rest over time.",
        },
      ]}
      related={[
        { href: "/seo-for-tradesmen", label: "SEO for tradesmen: how to show up on Google" },
        { href: "/marketing-for-tradesmen", label: "Marketing for tradesmen: what to do first" },
      ]}
      cta="Need a website that brings in work?"
    />
  );
}
