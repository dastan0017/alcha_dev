import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { config as loadEnv } from 'dotenv';
import { resolve } from 'node:path';

// Load the monorepo root .env so a single .env drives every app in dev/build.
loadEnv({ path: resolve(process.cwd(), '../../.env') });

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Next defaults this to HALF THE FREE DISK. On a 40 GB VPS shared with Postgres and
    // Docker, .next/cache/images grows into the tens of GB inside the container's
    // writable layer until Postgres hits ENOSPC — and it presents as a database failure.
    maximumDiskCacheSize: 512 * 1024 * 1024,
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Add production 301s here as the site grows. These run before the middleware.
  async redirects() {
    return [
      // RU is the unprefixed default; next-intl answers /ru with a temporary 307,
      // which search engines keep re-checking. Make it permanent.
      { source: '/ru', destination: '/', permanent: true },
      { source: '/ru/:path*', destination: '/:path*', permanent: true },
      // The old case about this site described its admin panel, which is gone.
      { source: '/works/alcha-dev', destination: '/', permanent: true },
      { source: '/en/works/alcha-dev', destination: '/en', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
