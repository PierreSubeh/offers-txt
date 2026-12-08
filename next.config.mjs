/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The generator grew into the official promo codes page generator.
      { source: '/generator', destination: '/promo-code-page-generator', permanent: true },
      { source: '/generator/:path*', destination: '/promo-code-page-generator', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
        ],
      },
      {
        source: '/schema.json',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Content-Type', value: 'application/schema+json' },
        ],
      },
    ];
  },
};

export default nextConfig;
