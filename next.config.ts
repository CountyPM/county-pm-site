import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Legacy top-level page consolidated into the canonical /resources/* path.
      // 308 (permanent) so search engines transfer ranking to the canonical URL.
      {
        source: "/rent-vs-sell",
        destination: "/resources/rent-vs-sell",
        permanent: true,
      },
      // Duplicate blog posts removed Dec 2026; the originals carry the series + FAQ wiring.
      {
        source: "/blog/the-tenant-who-went-silent-and-the-21-day-clock-that-kept-ticking-2",
        destination: "/blog/the-tenant-who-went-silent-and-the-21-day-clock-that-kept-ticking",
        permanent: true,
      },
      {
        source: "/blog/your-rental-is-only-as-good-as-your-rolodex-2",
        destination: "/blog/your-rental-is-only-as-good-as-your-rolodex",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
