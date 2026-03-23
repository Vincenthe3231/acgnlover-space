import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Align server date handling with Malaysia (GMT+8) where supported. */
  env: {
    TZ: "Asia/Kuala_Lumpur",
  },
  images: {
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
