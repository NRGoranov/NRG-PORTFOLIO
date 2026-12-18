/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
    // The link-preview image route reads its fonts and the sigil from disk at request time.
    outputFileTracingIncludes: {
      '/og-image': ['./assets/og-fonts/**/*', './public/brand/nrg-mark-white.svg'],
    },
  },
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'nrgtrw-images.s3.eu-central-1.amazonaws.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      // Typeable entry path for posts without a clickable link; the channel is part of the path.
      {
        source: '/restaurants/:channel(instagram|tiktok|youtube|linkedin|facebook)',
        destination: '/restaurant-websites?utm_source=:channel&utm_medium=organic_social&utm_campaign=nrg_launch&utm_content=restaurants',
        permanent: false,
      },
      { source: '/restaurants', destination: '/restaurant-websites', permanent: false },
      // Typeable entry path for posts without a clickable link; the channel is part of the path.
      {
        source: '/menus/:channel(instagram|tiktok|youtube|linkedin|facebook)',
        destination: '/restaurant-websites?utm_source=:channel&utm_medium=organic_social&utm_campaign=nrg_launch&utm_content=menus',
        permanent: false,
      },
      { source: '/menus', destination: '/restaurant-websites', permanent: false },
      // Typeable entry path for posts without a clickable link; the channel is part of the path.
      {
        source: '/tips/:channel(instagram|tiktok|youtube|linkedin|facebook)',
        destination: '/services?utm_source=:channel&utm_medium=organic_social&utm_campaign=nrg_launch&utm_content=tips',
        permanent: false,
      },
      { source: '/tips', destination: '/services', permanent: false },
      // Temporary: cPanel webmail. Easy to change or replace with a custom hostname later.
      {
        source: '/webmail',
        destination: 'https://s13845.fra1.stableserver.net:2096/',
        permanent: false,
      },
      {
        source: '/webmail/',
        destination: 'https://s13845.fra1.stableserver.net:2096/',
        permanent: false,
      },
      {
        source: '/webmail/:path*',
        destination: 'https://s13845.fra1.stableserver.net:2096/',
        permanent: false,
      },
    ]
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
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
        ],
      },
      {
        source: '/clothing/wishlist',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig



