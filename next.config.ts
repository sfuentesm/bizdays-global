import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize for production
  poweredByHeader: false,

  // Image optimization (when needed)
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Strict React mode for catching issues early
  reactStrictMode: true,

  // Permanent redirects for blog posts that moved to a new slug
  async redirects() {
    return [
      {
        source: "/:lang(en|es)/blog/public-holidays-2025-complete-guide-international-teams",
        destination: "/:lang/blog/public-holidays-2027-guide-international-teams",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
