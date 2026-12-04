import type { NextConfig } from 'next';
import { TOPICS_HREF } from './lib/site-nav';

const config: NextConfig = {
  async redirects() {
    return [
      { source: '/classes/:path*', destination: `${TOPICS_HREF}/:path*`, permanent: true },
    ];
  },
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
