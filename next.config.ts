import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/PokeAPI/sprites/**',
      },
    ],
  },
  // Optimize font loading
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

export default nextConfig
