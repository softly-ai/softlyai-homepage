/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/ai-chat",
        destination: "/clinic-coordinator-api",
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/clinic-coordinator-api",
        permanent: true,
      },
      {
        source: "/press",
        destination: "/news",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
