import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      { source: '/privacy', destination: '/privacy-policy', statusCode: 301 },
      { source: '/terms-of-use', destination: '/terms', statusCode: 301 },
      { source: '/terms-and-conditions', destination: '/terms', statusCode: 301 },
      { source: '/refund', destination: '/refund-policy', statusCode: 301 },
      { source: '/audit', destination: '/free-seo-audit', statusCode: 301 },
      { source: '/seo-audit', destination: '/free-seo-audit', statusCode: 301 },
      { source: '/faqs', destination: '/faq', statusCode: 301 },
      { source: '/work/saas-marketplace', destination: '/work/saas-mrkt', statusCode: 301 },
      { source: '/work/tint-studio', destination: '/work/tint-studio-ldn', statusCode: 301 },
      { source: '/work/binoy-fashion', destination: '/work/binoy', statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
