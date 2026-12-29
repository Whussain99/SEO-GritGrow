import ServiceDetail from "@/components/ServiceDetail";
import { pageMetadata } from "@/lib/site";

const PATH = "/seo-for-tradesmen";
const description =
  "Local SEO for tradesmen: Google Business Profile, service and area pages, reviews and site fixes that help nearby customers find you. See how it works.";

export const metadata = pageMetadata({
  title: "SEO for Tradesmen: Local Google Rankings",
  description,
  path: PATH,
});

export default function SeoForTradesmenPage() {
  return (
    <ServiceDetail
      path={PATH}
      name="SEO for tradesmen"
      heading="SEO for tradesmen"
      lead="When someone nearby searches for your trade, you want to be one of the names they see. Local SEO is the steady work that gets you there, without paying for each click."
      description={description}
      includes={{
        heading: "What local SEO covers",
        items: [
          {
            title: "Google Business Profile",
            body: "The right categories, services, areas, photos and opening hours, so Google knows what you do and where. This is what feeds the map results.",
          },
          {
            title: "Service and area pages",
            body: "Useful pages for the jobs and towns you want work from, each with its own photos and details. Not the same page copied for every town.",
          },
          {
            title: "Reviews",
            body: "A simple way to ask every happy customer, and to reply. Google says reviews can help your local ranking, and customers read them.",
          },
          {
            title: "Site health",
            body: "Clear titles, fast pages, sensible links between pages and no errors that stop Google reading or listing your site.",
          },
        ],
      }}
      process={{
        heading: "How we work on your rankings",
        items: [
          {
            title: "Check where you stand",
            body: "We look at your site, your Google Business Profile and who already shows up for your trade in your area.",
          },
          {
            title: "Fix what holds you back",
            body: "Pages Google cannot index, missing details and slow loading come first, because everything else depends on them.",
          },
          {
            title: "Build pages worth ranking",
            body: "We add and improve pages around the jobs you want more of, answering what customers really ask.",
          },
          {
            title: "Report and adjust",
            body: "Each month you see what was done, how your searches and enquiries are moving, and what comes next.",
          },
        ],
      }}
      price={{
        heading: "What it costs.",
        lead: "Local SEO is part of our Growth package at £795 a month, which includes eight hours of SEO work every month.",
        body: "Growth also includes two new Facebook and Instagram ads a month and website care. Setup is £200, and a new website is £600.",
      }}
      faqs={[
        {
          q: "How long does SEO take for a tradesman?",
          a: "Usually months rather than weeks. A new website takes longer than an established one, and a busy city takes longer than a small town. If you need work this month, adverts are quicker.",
        },
        {
          q: "Can you guarantee the top spot on Google?",
          a: "No, and Google itself warns against anyone who does. We can fix what is holding you back, build better pages and show you the results each month.",
        },
        {
          q: "Is SEO or advertising better for tradesmen?",
          a: "They do different jobs. Adverts can bring enquiries soon after launch but stop when you stop paying. SEO is slower to start, but the pages and reviews you build keep working.",
        },
        {
          q: "Can I do my own SEO?",
          a: "You can do a lot of it: complete your Google Business Profile, ask for reviews and add photos of every job. The website side takes more time and know-how, which is where an agency helps.",
        },
      ]}
      related={[
        { href: "/website-design-for-tradesmen", label: "Website design for tradesmen: what to include" },
        { href: "/meta-ads-for-tradespeople", label: "Meta Ads for tradespeople, compared with Checkatrade" },
      ]}
      cta="Want to show up when locals search?"
    />
  );
}
