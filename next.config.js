/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  assetPrefix: '/assets',
  experimental: {
    inlineCss: true,
  },
};

module.exports = nextConfig;