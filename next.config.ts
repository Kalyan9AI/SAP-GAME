import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export so we can deploy easily to Azure Static Web Apps
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
