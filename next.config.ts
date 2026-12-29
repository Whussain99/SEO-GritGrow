import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Stop other sites showing ours inside a frame.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Renamed pages and addresses from the previous website, so Google and old links reach the
  // current page instead of a "not found" page (which is marked noindex).
  async redirects() {
    return [
      { source: "/meta-ads-for-tradespeople", destination: "/meta-ads-for-tradesmen", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      // Temporary: the work page is due back once case studies are ready.
      { source: "/work.html", destination: "/about", permanent: false },
      { source: "/work", destination: "/about", permanent: false },
    ];
  },
};

export default nextConfig;
