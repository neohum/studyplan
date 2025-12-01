/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  assetPrefix: '/assets2',
  experimental: {
    inlineCss: true,
  },
};

module.exports = nextConfig;