import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Output as static HTML export for direct Netlify CDN deployment
  output: 'export',

  // Image optimisation for static export
  images: {
    unoptimized: true,
  },

  // Compiler options
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Experimental features for performance
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts', 'framer-motion'],
  },
};

export default nextConfig;
