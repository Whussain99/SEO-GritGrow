import Link from "next/link";
import { quoteHref } from "@/lib/site";

export const PRICES_CHECKED = "26 December 2026";

type Row = {
  name: string;
  href: string;
  fit: string;
  focus: string;
  price: React.ReactNode;
  confirm: string;
};

// Checkatrade figures are taken from its own pricing page, checked on PRICES_CHECKED.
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

/** GritGrow compared with Checkatrade. Used on the home and Meta Ads pages. */
export default function CompareTable() {
  return (
    <div className="compare__wrap">
      <table className="compare">
        <caption>GritGrow Meta Ads compared with Checkatrade</caption>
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
                  <span className="compare__rank">{i + 1}.</span>{" "}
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
