export type Faq = { q: string; a: string };

// Short, searchable questions, grouped by trade.
export type FaqGroup = { trade: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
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
