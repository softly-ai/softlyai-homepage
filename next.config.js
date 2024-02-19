/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/ai-chat",
        destination: "/clinic-coordinator-api",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
