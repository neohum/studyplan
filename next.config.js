/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  assetPrefix: '/static',
  experimental: {
    inlineCss: true,
  },
};

module.exports = nextConfig;