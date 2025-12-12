import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export', // Disabled to support dynamic API routes (Chatbot, Haris)
  images: { unoptimized: true },
};

export default nextConfig;
