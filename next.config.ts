import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Server code reads app/ to list prototypes, which makes tracing copy
  // every prototype asset into every function. Images are served statically.
  outputFileTracingExcludes: {
    '/**': ['./app/**/assets/**', './design/assets/**'],
  },
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
