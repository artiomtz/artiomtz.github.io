import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  compress: true,
  agentRules: false,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
