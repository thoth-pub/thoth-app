import type { NextConfig } from 'next';

// The Matomo origin (thoth-app#336), allowed for the tracker script and its requests. Empty when Matomo is not
// configured, so the policy then stays as it was. Only a plain host (and optional path) is accepted.
const matomoHost = (process.env.NEXT_PUBLIC_MATOMO_URL ?? '')
  .trim()
  .replace(/^https?:\/\//i, '')
  .replace(/\/+$/, '')
  .split('/')[0];
const matomoOrigin = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:\d{1,5})?$/i.test(matomoHost) ? `https://${matomoHost}` : '';

const nextConfig: NextConfig = {
  // The short commit SHA of the build (thoth-app#339), reported as the Matomo "Release" dimension.
  env: { NEXT_PUBLIC_APP_RELEASE: (process.env.VERCEL_GIT_COMMIT_SHA ?? '').slice(0, 7) },
  /* config options here */
  reactStrictMode: false,
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  turbopack: {
    rules: {
      '*.md': {
        loaders: ['raw-loader'],
        as: '*.js',
      },
    },
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.md$/,
      type: 'asset/source',
    });
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '**',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Content-Security-Policy',
            value: `default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://va.vercel-scripts.com ${matomoOrigin}; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src * data: blob:; media-src 'self' https://testcdn2.thoth.pub; connect-src 'self' ${process.env.NEXT_PUBLIC_THOTH_API_URL} ${process.env.NEXT_PUBLIC_META_API_URL} https://*.amazonaws.com https://va.vercel-scripts.com ${matomoOrigin}`,
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
