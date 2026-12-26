export type Package = {
  name: string;
  /** Short line under the name. */
  summary: string;
  price: string;
  period: "/month" | "one-off";
  /** One-off costs on top of the monthly price. */
  extras: string[];
  features: string[];
  /** What is or is not covered by website care. */
  care: { included: boolean; text: string };
  featured?: boolean;
};

export const packages: Package[] = [
  {
    name: "Leads",
    summary: "A steady flow of enquiries from Facebook and Instagram.",
    price: "£350",
    period: "/month",
    extras: ["£200 one-off setup"],
    features: [
      "Two new Facebook and Instagram ads created for you every month",
      "A dedicated enquiry form to capture every lead",
      "A clear monthly report on enquiries and results",
    ],
    care: { included: false, text: "Website and website care not included" },
  },
  {
    name: "Leads + Website",
    summary: "Ads that bring people in, and a website that wins them over.",
    price: "£449",
    period: "/month",
    extras: ["£600 website", "£200 one-off setup"],
    features: [
      "Everything in Leads",
      "A professionally built website of up to five pages",
    ],
    care: {
      included: true,
      text: "Website care included: hosting, security, backups and 30 minutes of edits each month",
    },
    featured: true,
  },
  {
    name: "Growth",
    summary: "Paid ads and Google rankings working together.",
    price: "£795",
    period: "/month",
    extras: ["£600 website", "£200 one-off setup"],
    features: [
      "Everything in Leads + Website",
      "Eight hours of local SEO every month to grow your Google rankings",
    ],
    care: { included: true, text: "Website care included" },
  },
  {
    name: "Website only",
    summary: "A professional website, built once and handed over.",
    price: "£750",
    period: "one-off",
    extras: [],
    features: ["A professionally built website of up to five pages"],
    care: {
      included: false,
      text: "Website care not included. Add it for £99/month",
    },
  },
];
