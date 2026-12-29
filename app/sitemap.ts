import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const routes = [
    "",
    "/services",
    "/website-design-for-tradesmen",
    "/seo-for-tradesmen",
    "/marketing-for-tradesmen",
    "/meta-ads-for-tradespeople",
    "/about",
    "/contact",
    "/privacy",
  ];

  return routes.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
