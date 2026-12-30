import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 75 is the default; 90 keeps the dark sky in the hero photo free of banding.
  images: { qualities: [75, 90] },
  // Ensure portfolio.json is bundled into the Vercel serverless output
  // so getPortfolioData() can read it at runtime on Vercel.
  outputFileTracingIncludes: {
    "/": ["./data/**/*"],
  },
};

export default nextConfig;
