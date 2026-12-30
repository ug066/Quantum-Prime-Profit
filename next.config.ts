import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      // Old → new page structure
      { source: "/faqs", destination: "/faq", permanent: true },
      { source: "/faq/", destination: "/faq", permanent: true },
      { source: "/disclaimer", destination: "/risk-disclaimer", permanent: true },
      { source: "/product", destination: "/features", permanent: true },
      { source: "/products", destination: "/features", permanent: true },
      { source: "/reviews", destination: "/quantum-prime-profit-review", permanent: true },
      { source: "/about", destination: "/", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
