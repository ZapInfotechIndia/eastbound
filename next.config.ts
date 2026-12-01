import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
 
  deploymentId: process.env.NEXT_DEPLOYMENT_ID || "eastbound-production",

  experimental: {
    serverActions: {
      allowedOrigins: [
        "eastboundgroup.com",
        "www.eastboundgroup.com",
      ],
    },
  },


  images: {
    // Hostinger's proxy times out when Sharp resizes images inside `next start`.
    // Serve the original files instead of `/_next/image`.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
