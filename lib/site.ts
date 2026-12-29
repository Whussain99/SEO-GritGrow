import type { Metadata } from "next";

export const site = {
  name: "GritGrow",
  title: "Marketing Agency for Tradesmen in the UK | GritGrow",
  description:
    "GritGrow is a UK marketing agency for tradesmen and tradespeople. Websites, local SEO and Meta Ads, with fixed prices and enquiries you can track.",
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
      "Marketing for tradesmen",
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

/** Preview shown when a page is shared. File: public/og.png */
const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "GritGrow, marketing agency for tradesmen",
};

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
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  };
}
