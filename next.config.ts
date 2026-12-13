import type { NextConfig } from "next";

const nextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  // The local PGlite fallback reads its schema at runtime, so ship it with the route.
  outputFileTracingIncludes: {
    "/api/quote": ["./migrations/**/*"],
  },
  agentRules: false,
  async redirects() {
    return [
      "/ypiresies/thermomonoseis",
      "/ypiresies/gypsosanides",
      "/ypiresies/dapeda-ependiseis",
      "/ypiresies/chromatismoi",
      "/ypiresies/ydravlikes-egkatastaseis",
    ].map((source) => ({
      source,
      destination: "/ypiresies/anakainiseis",
      permanent: false,
    })).concat([
      {
        source: "/ypiresies/skyrodema-ikriomata",
        destination: "/ypiresies/kataskevi-ktirion",
        permanent: false,
      },
    ]);
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
} satisfies NextConfig & { agentRules?: boolean };

export default nextConfig;
