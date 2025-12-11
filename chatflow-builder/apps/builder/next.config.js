/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@typebot-clone.io/database', '@typebot-clone.io/shared'],
  
  // Enable source maps for better debugging
  productionBrowserSourceMaps: true,
  
  // Development configuration
  ...(process.env.NODE_ENV === 'development' && {
    // Enable source maps in development
    webpack: (config, { dev, isServer }) => {
      if (dev && !isServer) {
        config.devtool = 'eval-source-map'
      }
      return config
    },
  }),
  
  // Experimental features for better debugging
  experimental: {
    // Enable better stack traces
    optimizePackageImports: ['@typebot-clone.io/ui'],
  },
}

module.exports = nextConfig