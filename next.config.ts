import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 1536 is the 760 px project column on a 2x screen. Without it the next size
    // up is 1920, half as many pixels again for no visible gain.
    deviceSizes: [640, 750, 828, 1080, 1200, 1536, 1920, 2560],
  },
};

export default nextConfig;
