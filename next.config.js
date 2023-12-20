/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/ai-lookup",
        destination: "https://ai-lookup.softly.ai",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
