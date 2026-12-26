import type { Metadata } from "next";

export const site = {
  name: "GritGrow",
  title: "Marketing Agency for Tradespeople in the UK | GritGrow",
  description:
    "GritGrow helps UK tradespeople win more jobs with websites, local SEO and Meta Ads. Fixed prices, no jargon and enquiries you can track.",
  defaultUrl: "https://gritgrow.co.uk",
} as const;

/** Every "get a quote" button goes straight to the enquiry form. */
export const quoteHref = "/contact#quote";

export const socialLinks = [
  { href: "https://www.facebook.com/profile.php?id=61597761037497", label: "Facebook" },
  { href: "https://www.instagram.com/gritgrow1/", label: "Instagram" },
] as const;

export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/apple-icon.png`,
    description: site.description,
    areaServed: { "@type": "Country", name: "United Kingdom" },
    sameAs: socialLinks.map((link) => link.href),
    knowsAbout: [
      "Website design for tradespeople",
      "Local SEO",
      "Google Business Profile",
      "Meta Ads",
      "Website security",
    ],
  };
}

/** Serialise JSON-LD for a <script> tag, escaping "<" so it cannot close the tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
] as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (fromEnv || site.defaultUrl).replace(/\/$/, "");
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${getSiteUrl()}${path === "/" ? "" : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
