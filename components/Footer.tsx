import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <p>
              GritGrow is a marketing agency for tradespeople. Straight talk,
              real results.
            </p>
          </div>
          <div>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__big" aria-hidden="true">
          GritGrow
        </div>
        <div className="footer__small">
          <span>
            &copy; {site.year} GritGrow. All rights reserved.
          </span>
          <span>Privacy &middot; Terms</span>
        </div>
      </div>
    </footer>
  );
}
