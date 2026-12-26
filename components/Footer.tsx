import Link from "next/link";
import CopyrightYear from "@/components/CopyrightYear";
import { navLinks, quoteHref, socialLinks } from "@/lib/site";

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
                <Link href={quoteHref}>Request a quote</Link>
              </li>
              <li>
                <Link href="/meta-ads-agencies-for-tradespeople">Meta Ads providers compared</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy policy</Link>
              </li>
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__big" aria-hidden="true">
          GritGrow
        </div>
        <div className="footer__small">
          <span>
            &copy; <CopyrightYear /> GritGrow. All rights reserved.
          </span>
          <span>
            <Link href="/privacy">Privacy policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
